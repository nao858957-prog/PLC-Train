// PLCシミュレーションエンジン
// ラダー（グリッド）を左→右の電力フローで評価する。三菱系のデバイス表記（X/Y=16進, M/T/C/D=10進）に準拠。

export const COLS = 12;          // 0..10 = 接点列, 11 = 出力（コイル）列
export const OUTCOL = COLS - 1;

const LIMITS = { X: 0x200, Y: 0x200, M: 8192, L: 8192, B: 0x800, SM: 2048, T: 256, C: 256, D: 4096, SD: 2048 };
const HEX = { X: 1, Y: 1, B: 1, H: 1 };
const DEV_RE = /^(SM|SD|X|Y|M|L|B|T|C|D)([0-9A-F]+)$/;

export function parseDev(s) {
  if (!s) return null;
  s = String(s).trim().toUpperCase();
  const m = s.match(DEV_RE);
  if (!m) return null;
  const type = m[1];
  const hex = !!HEX[type];
  if (!hex && /[A-F]/.test(m[2])) return null;
  const n = parseInt(m[2], hex ? 16 : 10);
  if (isNaN(n) || n < 0 || n >= LIMITS[type]) return null;
  return { type, n, name: type + (hex ? n.toString(16).toUpperCase() : String(n)) };
}

export function parseOperand(s) {
  if (!s) return null;
  s = String(s).trim().toUpperCase();
  let m = s.match(/^K(-?\d+)$/);
  if (m) return { type: 'K', value: parseInt(m[1], 10), name: 'K' + parseInt(m[1], 10) };
  m = s.match(/^H([0-9A-F]+)$/);
  if (m) return { type: 'K', value: parseInt(m[1], 16), name: 'H' + m[1] };
  return parseDev(s);
}

export const isBitType = (t) => ['X', 'Y', 'M', 'L', 'B', 'SM', 'T', 'C'].includes(t);
export const isWordType = (t) => ['D', 'SD', 'T', 'C', 'K'].includes(t);

export const CONTACT_TYPES = ['NO', 'NC', 'P', 'F', 'CMP', 'H'];
export const OUTPUT_TYPES = ['OUT', 'SET', 'RST', 'PLS', 'PLF', 'FN'];
export const isOutputCell = (c) => c && OUTPUT_TYPES.includes(c.t);
export const isContactCell = (c) => c && CONTACT_TYPES.includes(c.t);

export const FN_DEFS = {
  MOV: 2, MOVP: 2, INC: 1, INCP: 1, DEC: 1, DECP: 1,
  '+': 3, '+P': 3, '-': 3, '-P': 3, ADD: 3, ADDP: 3, SUB: 3, SUBP: 3, ZRST: 2, ZRSTP: 2,
  '*': 3, '*P': 3, '/': 3, '/P': 3, MUL: 3, MULP: 3, DIV: 3, DIVP: 3,
  BMOV: 3, BMOVP: 3, FMOV: 3, FMOVP: 3,
};

function newMem() {
  return {
    X: new Uint8Array(LIMITS.X), Y: new Uint8Array(LIMITS.Y), M: new Uint8Array(LIMITS.M),
    L: new Uint8Array(LIMITS.L), B: new Uint8Array(LIMITS.B), SM: new Uint8Array(LIMITS.SM),
    D: new Int16Array(LIMITS.D), SD: new Int16Array(LIMITS.SD),
    TC: new Uint8Array(LIMITS.T), TS: new Uint8Array(LIMITS.T), TN: new Int32Array(LIMITS.T), TA: new Float64Array(LIMITS.T),
    CC: new Uint8Array(LIMITS.C), CS: new Uint8Array(LIMITS.C), CN: new Int32Array(LIMITS.C),
  };
}

export function emptyRow() {
  return { cells: new Array(COLS).fill(null), v: new Array(COLS).fill(false), dirty: false };
}

export function newProgram(nRows = 20) {
  const rows = [];
  for (let i = 0; i < nRows; i++) rows.push(emptyRow());
  return { rows, comments: {} };
}

export function cloneProgram(p) {
  return JSON.parse(JSON.stringify(p));
}

const rowEmpty = (row) => row.cells.every((c) => !c) && row.v.every((v) => !v);

// 回路ブロック（ラング）を求める: 縦線でつながった連続行
export function findRungs(rows) {
  const rungs = [];
  let r = 0;
  while (r < rows.length) {
    if (rowEmpty(rows[r])) { r++; continue; }
    let e = r;
    while (e < rows.length - 1 && rows[e].v.some((v, i) => v && i > 0)) e++;
    rungs.push({ s: r, e });
    r = e + 1;
  }
  return rungs;
}

// ステップ数（概算）
export function cellSteps(c) {
  if (!c) return 0;
  switch (c.t) {
    case 'H': return 0;
    case 'NO': case 'NC': return 1;
    case 'P': case 'F': return 2;
    case 'CMP': return 3;
    case 'OUT': { const d = parseDev(c.d); return d && (d.type === 'T' || d.type === 'C') ? 4 : 1; }
    case 'SET': case 'RST': return 1;
    case 'PLS': case 'PLF': return 2;
    case 'FN': return 1 + (c.ops ? c.ops.length : 0);
    default: return 1;
  }
}

export function countSteps(program) {
  let s = 0;
  const rungs = findRungs(program.rows);
  for (const { s: a, e: b } of rungs) {
    for (let r = a; r <= b; r++) for (const c of program.rows[r].cells) s += cellSteps(c);
    s += (b - a); // 分岐（ORB/MPS等）の概算
  }
  return s + 1; // END
}

export function rungStartSteps(program) {
  // 各ラング先頭のステップ番号（表示用）
  const map = new Map();
  let s = 0;
  for (const { s: a, e: b } of findRungs(program.rows)) {
    map.set(a, s);
    for (let r = a; r <= b; r++) for (const c of program.rows[r].cells) s += cellSteps(c);
    s += (b - a);
  }
  map.set('END', s);
  return map;
}

// 変換（回路チェック）
export function validate(program) {
  const errs = [];
  const rows = program.rows;
  const filled = (r, c) => r >= 0 && r < rows.length && c >= 0 && c < COLS && !!rows[r].cells[c];
  // 境界(左端=列c)でつながる行グループ
  const group = (r, c) => {
    let a = r, b = r;
    while (a > 0 && rows[a - 1].v[c]) a--;
    while (b < rows.length - 1 && rows[b].v[c]) b++;
    return [a, b];
  };
  const hasLeft = (r, c) => {
    if (c === 0) return true;
    const [a, b] = group(r, c);
    for (let i = a; i <= b; i++) if (filled(i, c - 1)) return true;
    return false;
  };
  const hasRight = (r, c) => {
    const [a, b] = group(r, c + 1);
    for (let i = a; i <= b; i++) if (filled(i, c + 1)) return true;
    return false;
  };
  for (let r = 0; r < rows.length; r++) {
    for (let c = 0; c < COLS; c++) {
      const cell = rows[r].cells[c];
      if (!cell) continue;
      if (c === OUTCOL && !isOutputCell(cell)) errs.push({ r, c, msg: '出力列（右端）には接点・横線は置けません' });
      if (c !== OUTCOL && isOutputCell(cell)) errs.push({ r, c, msg: 'コイル・応用命令は右端に置いてください' });
      if (!hasLeft(r, c)) errs.push({ r, c, msg: '左側の回路とつながっていません' });
      if (c !== OUTCOL && !hasRight(r, c)) errs.push({ r, c, msg: '右側の回路とつながっていません（出力まで線が必要）' });
    }
  }
  for (const { s, e } of findRungs(rows)) {
    let hasOut = false;
    for (let r = s; r <= e; r++) if (rows[r].cells[OUTCOL]) hasOut = true;
    if (!hasOut) errs.push({ r: s, c: 0, msg: '回路に出力（コイル/命令）がありません' });
  }
  // 二重コイルの警告
  const outs = new Map();
  rows.forEach((row, r) => {
    const c = row.cells[OUTCOL];
    if (c && c.t === 'OUT') {
      const d = parseDev(c.d);
      if (d && d.type !== 'T' && d.type !== 'C') {
        if (outs.has(d.name)) errs.push({ r, c: OUTCOL, msg: `二重コイル: ${d.name} は既に ${outs.get(d.name) + 1}行目で使われています`, warn: true });
        else outs.set(d.name, r);
      }
    }
  });
  return errs;
}

export class PLC {
  constructor() {
    this.mem = newMem();
    this.program = null;
    this.rungs = [];
    this.cellState = new Map();
    this.timeMs = 0;
    this.scanCount = 0;
    this.scanTimeMs = 0;
    this.running = false;
    this.lastError = null;
  }

  load(program) {
    this.program = cloneProgram(program);
    this.rungs = findRungs(this.program.rows);
    this.cellState.clear();
  }

  clearDevices(keepX = true) {
    const x = this.mem.X.slice();
    this.mem = newMem();
    if (keepX) this.mem.X.set(x);
    this.cellState.clear();
    this.scanCount = 0;
  }

  // ---- デバイスアクセス ----
  getBit(name) {
    const d = typeof name === 'string' ? parseDev(name) : name;
    if (!d) return 0;
    const m = this.mem;
    switch (d.type) {
      case 'T': return m.TS[d.n];
      case 'C': return m.CS[d.n];
      case 'D': case 'SD': return m[d.type][d.n] ? 1 : 0;
      default: return m[d.type][d.n];
    }
  }
  setBit(name, v) {
    const d = typeof name === 'string' ? parseDev(name) : name;
    if (!d) return;
    const m = this.mem;
    v = v ? 1 : 0;
    switch (d.type) {
      case 'T': m.TS[d.n] = v; break;
      case 'C': m.CS[d.n] = v; break;
      case 'D': case 'SD': m[d.type][d.n] = v; break;
      default: m[d.type][d.n] = v;
    }
  }
  getWord(op) {
    const d = typeof op === 'string' ? parseOperand(op) : op;
    if (!d) return 0;
    const m = this.mem;
    switch (d.type) {
      case 'K': return d.value;
      case 'T': return m.TN[d.n];
      case 'C': return m.CN[d.n];
      case 'D': case 'SD': return m[d.type][d.n];
      default: return this.getBit(d);
    }
  }
  setWord(op, v) {
    const d = typeof op === 'string' ? parseOperand(op) : op;
    if (!d) return;
    const m = this.mem;
    v = (v | 0);
    switch (d.type) {
      case 'T': m.TN[d.n] = v; break;
      case 'C': m.CN[d.n] = v; break;
      case 'D': case 'SD': m[d.type][d.n] = v; break;
      case 'K': break;
      default: this.setBit(d, v & 1);
    }
  }

  // ---- スキャン ----
  updateSpecial(dt) {
    const sm = this.mem.SM;
    this.timeMs += dt;
    const t = this.timeMs;
    sm[400] = 1; sm[401] = 0;
    sm[402] = this.scanCount === 0 ? 1 : 0;
    sm[403] = this.scanCount === 0 ? 0 : 1;
    sm[409] = Math.floor(t / 5) % 2;      // 0.01s
    sm[410] = Math.floor(t / 50) % 2;     // 0.1s
    sm[411] = Math.floor(t / 100) % 2;    // 0.2s
    sm[412] = Math.floor(t / 500) % 2;    // 1s
    sm[413] = Math.floor(t / 1000) % 2;   // 2s
    this.mem.SD[520] = Math.round(this.scanTimeMs * 10); // 現在スキャンタイム(0.1ms)
  }

  scan(dt) {
    if (!this.program) return;
    this.updateSpecial(dt);
    const rows = this.program.rows;
    for (const { s, e } of this.rungs) this.evalRung(rows, s, e, dt);
    this.scanCount++;
    this.scanTimeMs = 0.2 + countStepsCached(this) * 0.0004;
  }

  evalRung(rows, rs, re, dt) {
    const n = re - rs + 1;
    let inp = new Array(n).fill(true);
    for (let c = 0; c < OUTCOL; c++) {
      const out = new Array(n);
      for (let i = 0; i < n; i++) {
        const cell = rows[rs + i].cells[c];
        out[i] = cell ? this.evalContact(cell, inp[i], (rs + i) * COLS + c) : false;
      }
      const next = new Array(n).fill(false);
      let i = 0;
      while (i < n) {
        let j = i;
        while (j < n - 1 && rows[rs + j].v[c + 1]) j++;
        let p = false;
        for (let k = i; k <= j; k++) if (out[k]) { p = true; break; }
        for (let k = i; k <= j; k++) next[k] = p;
        i = j + 1;
      }
      inp = next;
    }
    for (let i = 0; i < n; i++) {
      const cell = rows[rs + i].cells[OUTCOL];
      if (cell) this.execOut(cell, inp[i], (rs + i) * COLS + OUTCOL, dt);
    }
  }

  evalContact(cell, p, key) {
    switch (cell.t) {
      case 'H': return p;
      case 'NO': return p && !!this.getBit(cell.d);
      case 'NC': return p && !this.getBit(cell.d);
      case 'P': case 'F': {
        const cur = !!this.getBit(cell.d);
        const prev = this.cellState.has(key) ? this.cellState.get(key) : cur;
        this.cellState.set(key, cur);
        return p && (cell.t === 'P' ? cur && !prev : !cur && prev);
      }
      case 'CMP': {
        const a = this.getWord(cell.a), b = this.getWord(cell.b);
        let r = false;
        switch (cell.op) {
          case '=': r = a === b; break;
          case '<>': r = a !== b; break;
          case '>': r = a > b; break;
          case '<': r = a < b; break;
          case '>=': r = a >= b; break;
          case '<=': r = a <= b; break;
        }
        return p && r;
      }
    }
    return false;
  }

  edge(key, p) {
    const prev = !!this.cellState.get(key);
    this.cellState.set(key, p);
    return p && !prev;
  }

  execOut(cell, p, key, dt) {
    const m = this.mem;
    switch (cell.t) {
      case 'OUT': {
        const d = parseDev(cell.d);
        if (!d) return;
        if (d.type === 'T') {
          const set = this.getWord(cell.k);
          m.TC[d.n] = p ? 1 : 0;
          if (p) {
            if (!m.TS[d.n]) {
              m.TA[d.n] += dt;
              m.TN[d.n] = Math.min(set, Math.floor(m.TA[d.n] / 100));
              if (m.TN[d.n] >= set) m.TS[d.n] = 1;
            }
          } else { m.TA[d.n] = 0; m.TN[d.n] = 0; m.TS[d.n] = 0; }
        } else if (d.type === 'C') {
          const set = this.getWord(cell.k);
          m.CC[d.n] = p ? 1 : 0;
          if (this.edge(key, p) && m.CN[d.n] < set) m.CN[d.n]++;
          m.CS[d.n] = m.CN[d.n] >= set ? 1 : 0;
        } else this.setBit(d, p);
        break;
      }
      case 'SET': if (p) this.setBit(cell.d, 1); break;
      case 'RST': {
        if (!p) break;
        const d = parseDev(cell.d);
        if (!d) break;
        if (d.type === 'T') { m.TA[d.n] = 0; m.TN[d.n] = 0; m.TS[d.n] = 0; }
        else if (d.type === 'C') { m.CN[d.n] = 0; m.CS[d.n] = 0; }
        else if (d.type === 'D' || d.type === 'SD') m[d.type][d.n] = 0;
        else this.setBit(d, 0);
        break;
      }
      case 'PLS': this.setBit(cell.d, this.edge(key, p)); break;
      case 'PLF': {
        const prev = !!this.cellState.get(key);
        this.cellState.set(key, p);
        this.setBit(cell.d, !p && prev);
        break;
      }
      case 'FN': {
        let name = cell.name;
        const pulse = /P$/.test(name) && name !== 'P';
        const run = pulse ? this.edge(key, p) : p;
        if (!run) break;
        if (pulse) name = name.slice(0, -1);
        const o = cell.ops;
        switch (name) {
          case 'MOV': this.setWord(o[1], this.getWord(o[0])); break;
          case 'INC': this.setWord(o[0], this.getWord(o[0]) + 1); break;
          case 'DEC': this.setWord(o[0], this.getWord(o[0]) - 1); break;
          case '+': case 'ADD': this.setWord(o[2], this.getWord(o[0]) + this.getWord(o[1])); break;
          case '-': case 'SUB': this.setWord(o[2], this.getWord(o[0]) - this.getWord(o[1])); break;
          case '*': case 'MUL': this.setWord(o[2], this.getWord(o[0]) * this.getWord(o[1])); break;
          case '/': case 'DIV': {
            const b = this.getWord(o[1]);
            if (b === 0) break; // 0除算は実行しない（実機は演算エラー）
            const a = this.getWord(o[0]);
            const q = Math.trunc(a / b);
            this.setWord(o[2], q);
            const d = parseDev(o[2]);
            if (d && d.type === 'D') m.D[d.n + 1] = a - q * b; // 余りは次の番号へ（三菱と同じ）
            break;
          }
          case 'BMOV': case 'FMOV': {
            const s0 = parseDev(o[0]), d0 = parseDev(o[1]), n = Math.max(0, Math.min(512, this.getWord(o[2])));
            if (!d0 || d0.type !== 'D') break;
            const vals = [];
            for (let i = 0; i < n; i++) vals.push(name === 'FMOV' || !s0 || s0.type !== 'D' ? this.getWord(o[0]) : m.D[s0.n + i]);
            for (let i = 0; i < n; i++) if (d0.n + i < m.D.length) m.D[d0.n + i] = vals[i];
            break;
          }
          case 'ZRST': {
            const a = parseDev(o[0]), b = parseDev(o[1]);
            if (a && b && a.type === b.type) for (let i = a.n; i <= b.n; i++) {
              if (a.type === 'D') m.D[i] = 0; else this.setBit({ type: a.type, n: i }, 0);
            }
            break;
          }
        }
        break;
      }
    }
  }
}

function countStepsCached(plc) {
  if (plc._stepsFor !== plc.program) { plc._steps = countSteps(plc.program); plc._stepsFor = plc.program; }
  return plc._steps;
}

// プログラム比較（照合）
export function programsEqual(a, b) {
  if (!a || !b) return false;
  const norm = (p) => {
    const rows = p.rows.map((r) => ({ c: r.cells, v: r.v }));
    while (rows.length && rows[rows.length - 1].c.every((x) => !x) && rows[rows.length - 1].v.every((x) => !x)) rows.pop();
    return JSON.stringify(rows);
  };
  return norm(a) === norm(b);
}

export function diffRows(a, b) {
  const n = Math.max(a.rows.length, b.rows.length);
  const out = [];
  for (let i = 0; i < n; i++) {
    const ra = a.rows[i], rb = b.rows[i];
    const sa = ra ? JSON.stringify({ c: ra.cells, v: ra.v }) : JSON.stringify({ c: new Array(COLS).fill(null), v: new Array(COLS).fill(false) });
    const sb = rb ? JSON.stringify({ c: rb.cells, v: rb.v }) : JSON.stringify({ c: new Array(COLS).fill(null), v: new Array(COLS).fill(false) });
    if (sa !== sb) out.push(i);
  }
  return out;
}
