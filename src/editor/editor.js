// GX Works風ラダーエディタ
import { h, toast, win, confirmBox, store } from '../ui.js';
import { PLC, COLS, OUTCOL, emptyRow, newProgram, cloneProgram, validate, countSteps, rungStartSteps, findRungs, parseDev, programsEqual, isOutputCell } from '../plc/plc.js';
import { parseInstr, cellText, MN_HELP } from '../plc/instr.js';
import { Machine, SimpleWiring, DEFAULT_COMMENTS } from '../sim/machine.js';
import { MachineView } from '../sim/machineView.js';
import { OnlineState, PlcUnitView, openConnDialog, writeToPLC, readFromPLC, verifyWithPLC, remoteOp, onlineChange, backupPLC, restorePLC } from './online.js';
import { openDevMon, openCurChange, openSearch, openComments, openCrossRef } from './tools.js';

const CW0 = 84, RH = 58, GUT = 54, TOP = 6;

export class LadderEditor {
  constructor(container, opts = {}) {
    this.opts = opts;
    this.saveKey = opts.saveKey || 'editor.free';
    this.prog = store.get(this.saveKey, null) || newProgram(16);
    if (!this.prog.comments || !Object.keys(this.prog.comments).length) this.prog.comments = { ...DEFAULT_COMMENTS, ...(this.prog.comments || {}) };
    this.cur = { r: 0, c: 0 };
    this.CW = CW0;
    this.mode = 'write';
    this.showComments = true;
    this.undo = []; this.redo = [];
    this.errors = [];
    this.marks = new Set();     // 照合不一致などの強調行
    this.events = new Set();
    this.listeners = [];

    this.machine = new Machine();
    this.wiring = new SimpleWiring(this.machine);
    this.online = new OnlineState(opts.onlineInit);

    this.build(container);
    this.loop = this.loop.bind(this);
    this.last = performance.now();
    this.acc = 0;
    this.raf = requestAnimationFrame(this.loop);
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    this.destroyed = true;
    document.querySelectorAll('.win, .modal-bg').forEach((w) => w.remove());
    window.removeEventListener('resize', this._onResize);
  }

  emit(ev) { this.events.add(ev); this.listeners.forEach((f) => f(ev)); }

  // ---------- 画面構築 ----------
  build(container) {
    const root = h('div', { class: 'ed-root' });
    this.root = root;
    container.appendChild(root);

    root.appendChild(this.buildMenu());
    root.appendChild(this.buildToolbar());

    const main = h('div', { class: 'ed-main' });
    root.appendChild(main);
    this.lessonPane = h('div', { class: 'ed-lesson hidden' });
    main.appendChild(this.lessonPane);

    const side = h('div', { class: 'ed-side' });
    const center = h('div', { class: 'ed-center' });
    this.tabTitle = h('div', { class: 'ed-tab' });
    const tgL = h('button', { class: 'pane-tg', title: 'レッスン欄の表示/非表示' }, '◧ レッスン');
    const tgR = h('button', { class: 'pane-tg', title: '装置・PLC欄の表示/非表示' }, '装置・PLC ◨');
    tgL.onclick = () => { this.lessonPane.classList.toggle('collapsed'); };
    tgR.onclick = () => { side.classList.toggle('collapsed'); };
    center.appendChild(h('div', { class: 'ed-tabs' }, tgL, this.tabTitle, h('span', { style: { flex: 1 } }), tgR));
    this.wrap = h('div', { class: 'ed-canvas-wrap', tabIndex: 0 });
    this.canvas = h('canvas', { class: 'ed-canvas' });
    this.wrap.appendChild(this.canvas);
    center.appendChild(this.wrap);
    main.appendChild(center);

    main.appendChild(side);
    this.plcView = new PlcUnitView(side, this);
    this.machineView = new MachineView(side, this.machine, this.wiring, () => this.lastInputs || {});

    this.status = h('div', { class: 'ed-status' });
    root.appendChild(this.status);

    this.wrap.addEventListener('keydown', (e) => this.onKey(e));
    this.canvas.addEventListener('mousedown', (e) => this.onMouse(e));
    this.canvas.addEventListener('dblclick', (e) => this.onDbl(e));
    this._onResize = () => this.machineView.resize();
    window.addEventListener('resize', this._onResize);
    setTimeout(() => this.wrap.focus(), 50);
  }

  buildMenu() {
    const menus = [
      ['プロジェクト', [
        ['新規作成', () => this.newProject()],
        ['ファイルに保存（エクスポート）', () => this.exportFile()],
        ['ファイルから開く（インポート）', () => this.importFile()],
      ]],
      ['編集', [
        ['元に戻す  Ctrl+Z', () => this.doUndo()],
        ['やり直し  Ctrl+Y', () => this.doRedo()],
        ['行挿入  Shift+Insert', () => this.insertRow()],
        ['行削除  Shift+Delete', () => this.deleteRow()],
        ['書込モード  F2', () => this.setMode('write')],
        ['読出モード  Shift+F2', () => this.setMode('read')],
      ]],
      ['検索', [
        ['デバイス検索  Ctrl+F', () => openSearch(this)],
        ['クロスリファレンス', () => openCrossRef(this)],
      ]],
      ['変換', [
        ['変換  F4', () => this.convert()],
        ['変換＋RUN中書込  Shift+Alt+F4', () => onlineChange(this)],
      ]],
      ['表示', [
        ['コメント表示 切替  Ctrl+F5', () => { this.showComments = !this.showComments; }],
        ['デバイスコメント編集', () => openComments(this)],
      ]],
      ['オンライン', [
        ['接続先指定', () => openConnDialog(this)],
        ['PLC書込', () => writeToPLC(this)],
        ['PLC読出', () => readFromPLC(this)],
        ['PLCとの照合', () => verifyWithPLC(this)],
        ['PLCバックアップ（デバイスメモリ含む一括読出）', () => backupPLC(this)],
        ['PLCリストア（バックアップから書き戻し）', () => restorePLC(this)],
        ['リモート操作（RUN/STOP）', () => remoteOp(this)],
        ['モニタ開始  F3', () => this.startMonitor()],
        ['モニタ停止  Ctrl+F3', () => this.setMode('write')],
      ]],
      ['デバッグ', [
        ['デバイス一括モニタ', () => openDevMon(this)],
        ['現在値変更', () => openCurChange(this)],
      ]],
    ];
    const bar = h('div', { class: 'ed-menubar' });
    for (const [name, items] of menus) {
      const dd = h('div', { class: 'dd' });
      for (const [label, fn] of items) dd.appendChild(h('div', { class: 'dd-item', onclick: () => { closeAll(); fn(); } }, label));
      const m = h('div', { class: 'menu' }, h('span', {}, name), dd);
      m.addEventListener('click', (e) => { if (e.target.closest('.dd')) return; const open = m.classList.contains('open'); closeAll(); if (!open) m.classList.add('open'); });
      m.addEventListener('mouseenter', () => { if (bar.querySelector('.menu.open')) { closeAll(); m.classList.add('open'); } });
      bar.appendChild(m);
    }
    const closeAll = () => bar.querySelectorAll('.menu.open').forEach((x) => x.classList.remove('open'));
    document.addEventListener('click', (e) => { if (!bar.contains(e.target)) closeAll(); });
    return bar;
  }

  buildToolbar() {
    const tb = h('div', { class: 'ed-toolbar' });
    const btn = (sym, key, title, fn, cls = '') => {
      const b = h('button', { class: 'tb ' + cls, title: `${title}  [${key}]` }, h('span', { class: 'sym', html: sym }), h('span', { class: 'key' }, key));
      b.onclick = () => { fn(); this.wrap.focus(); };
      return b;
    };
    tb.append(
      btn('<b>✎</b>', 'F2', '書込モード', () => this.setMode('write'), 'mode-w'),
      btn('<b>👁</b>', 'F3', 'モニタ開始', () => this.startMonitor(), 'mode-m'),
      btn('<b>⇄</b>', 'F4', '変換', () => this.convert(), 'conv'),
      h('span', { class: 'tb-sep' }),
      btn('┤&nbsp;├', 'F5', 'a接点', () => this.openInput('LD')),
      btn('┤&nbsp;├<sub>OR</sub>', 'sF5', '並列a接点', () => this.openInput('OR')),
      btn('┤/├', 'F6', 'b接点', () => this.openInput('LDI')),
      btn('┤/├<sub>OR</sub>', 'sF6', '並列b接点', () => this.openInput('ORI')),
      btn('┤↑├', 'sF7', '立上りパルス', () => this.openInput('LDP')),
      btn('─( )', 'F7', 'コイル', () => this.openInput('OUT')),
      btn('─[ ]', 'F8', '応用命令', () => this.openInput('SET')),
      h('span', { class: 'tb-sep' }),
      btn('──', 'F9', '横線入力', () => this.placeH()),
      btn('│', 'sF9', '縦線入力', () => this.toggleV(true)),
      btn('<s>──</s>', 'cF9', '横線削除', () => this.delH()),
      btn('<s>│</s>', 'cF10', '縦線削除', () => this.toggleV(false)),
      h('span', { class: 'tb-sep' }),
      btn('⚙', '', '接続先指定', () => openConnDialog(this)),
      btn('⤓PLC', '', 'PLC書込', () => writeToPLC(this)),
      btn('⤒PLC', '', 'PLC読出', () => readFromPLC(this)),
      btn('≡', '', 'PLCとの照合', () => verifyWithPLC(this)),
      btn('💾BK', '', 'PLCバックアップ（プログラム＋コメント＋デバイスメモリ）', () => backupPLC(this)),
      btn('♻RS', '', 'PLCリストア（バックアップから書き戻し）', () => restorePLC(this)),
      btn('▦', '', 'デバイス一括モニタ', () => openDevMon(this)),
      btn('✐', '', '現在値変更', () => openCurChange(this)),
    );
    return tb;
  }

  // ---------- 状態操作 ----------
  snapshot() { this.undo.push(JSON.stringify(this.prog)); if (this.undo.length > 100) this.undo.shift(); this.redo = []; }
  doUndo() { if (!this.undo.length) return; this.redo.push(JSON.stringify(this.prog)); this.prog = JSON.parse(this.undo.pop()); this.save(); }
  doRedo() { if (!this.redo.length) return; this.undo.push(JSON.stringify(this.prog)); this.prog = JSON.parse(this.redo.pop()); this.save(); }
  save() { store.set(this.saveKey, this.prog); }

  loadProgram(p, { keepUndo = false } = {}) {
    if (!keepUndo) { this.undo = []; this.redo = []; }
    this.prog = cloneProgram(p);
    if (!this.prog.comments) this.prog.comments = {};
    this.errors = []; this.marks.clear();
    this.cur = { r: 0, c: 0 };
    this.save();
  }

  ensureRows(n) { while (this.prog.rows.length < n) this.prog.rows.push(emptyRow()); }
  dirty(r) { if (this.prog.rows[r]) this.prog.rows[r].dirty = true; this.errors = []; this.marks.clear(); }
  hasDirty() { return this.prog.rows.some((r) => r.dirty); }

  setMode(m) {
    this.mode = m;
    if (m !== 'monitor') this.monitorOn = false;
  }

  requireWrite() {
    if (this.mode !== 'write') { toast(this.mode === 'monitor' ? 'モニタ中は編集できません。<b>F2</b>で書込モードに戻してください' : '読出モードです。<b>F2</b>で書込モードにしてください', 'warn'); return false; }
    return true;
  }

  // ---------- 編集 ----------
  openInput(defMn, initial = '') {
    if (!this.requireWrite()) return;
    document.querySelectorAll('.in-box').forEach((b) => b.remove());
    const { r, c } = this.cur;
    const rect = this.canvas.getBoundingClientRect();
    const x = rect.left + GUT + c * this.CW - this.wrap.scrollLeft * 0 + 0;
    const y = rect.top + TOP + (r + 1) * RH;
    const sel = h('select', { class: 'in-sym' },
      ...[['LD', '┤ ├  a接点'], ['LDI', '┤/├  b接点'], ['OR', '┤ ├  並列a'], ['ORI', '┤/├  並列b'], ['LDP', '┤↑├ 立上り'], ['LDF', '┤↓├ 立下り'], ['OUT', '( )  コイル'], ['SET', '[ ]  応用命令']]
        .map(([v, l]) => h('option', { value: v, selected: v === defMn || (defMn === 'RST' && v === 'SET') }, l)));
    const inp = h('input', { class: 'in-text', value: initial, spellcheck: false, autocomplete: 'off' });
    const msg = h('div', { class: 'in-msg' });
    const help = h('div', { class: 'in-help hidden' }, h('table', {}, ...MN_HELP.map(([a, b]) => h('tr', {}, h('td', {}, a), h('td', {}, b)))));
    const ok = h('button', { class: 'btn primary small' }, 'OK');
    const cancel = h('button', { class: 'btn small' }, 'キャンセル');
    const hb = h('button', { class: 'btn small' }, '?');
    const box = h('div', { class: 'in-box' }, h('div', { class: 'in-title' }, '回路入力'), h('div', { class: 'in-row' }, sel, inp, ok, cancel, hb), msg, help);
    document.body.appendChild(box);
    box.style.left = Math.min(window.innerWidth - 480, Math.max(4, x)) + 'px';
    box.style.top = Math.min(window.innerHeight - 120, y + 4) + 'px';
    const close = () => { box.remove(); this.wrap.focus(); };
    const apply = () => {
      let mn = sel.value;
      if (mn === 'SET' && !/^\s*(SET|RST|PLS|PLF|MOV|INC|DEC|\+|-|ADD|SUB|ZRST)/i.test(inp.value)) mn = 'SET';
      const res = parseInstr(inp.value, mn);
      if (!res.ok) { msg.textContent = res.err; inp.focus(); return; }
      close();
      this.place(res);
    };
    ok.onclick = apply; cancel.onclick = close; hb.onclick = () => help.classList.toggle('hidden');
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); apply(); }
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      e.stopPropagation();
    });
    inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length);
  }

  place(res) {
    if (!this.requireWrite()) return;
    const { r, c } = this.cur;
    this.ensureRows(r + 3);
    const rows = this.prog.rows;
    if (res.place === 'out') {
      this.snapshot();
      const row = rows[r];
      const wasEmpty = row.cells.every((x) => !x);
      row.cells[OUTCOL] = res.cell;
      for (let i = Math.min(c, OUTCOL); i < OUTCOL; i++) if (!row.cells[i]) row.cells[i] = { t: 'H' };
      // 並列出力の自動縦線
      if (wasEmpty && c > 0 && r > 0 && rows[r - 1].cells[c - 1] && rows[r - 1].cells[OUTCOL]) rows[r - 1].v[c] = true;
      this.dirty(r); if (r > 0) this.dirty(r - 1);
      this.cur = { r: r + 1, c: 0 };
    } else {
      if (c === OUTCOL) { toast('右端は出力（コイル）専用の列です。接点はその左に置いてください', 'warn'); return; }
      this.snapshot();
      rows[r].cells[c] = res.cell;
      if (res.place === 'parallel' && r > 0) {
        rows[r - 1].v[c + 1] = true;
        if (c > 0) rows[r - 1].v[c] = true;
        this.dirty(r - 1);
      }
      this.dirty(r);
      this.cur = { r, c: Math.min(OUTCOL, c + 1) };
    }
    this.ensureRows(this.cur.r + 3);
    this.save();
  }

  placeH() {
    if (!this.requireWrite()) return;
    const { r, c } = this.cur;
    if (c === OUTCOL) { toast('右端の列には横線を置けません', 'warn'); return; }
    this.snapshot(); this.ensureRows(r + 2);
    this.prog.rows[r].cells[c] = { t: 'H' }; this.dirty(r);
    this.cur.c = Math.min(OUTCOL, c + 1); this.save();
  }
  delH() {
    if (!this.requireWrite()) return;
    const cell = this.prog.rows[this.cur.r]?.cells[this.cur.c];
    if (cell && cell.t === 'H') { this.snapshot(); this.prog.rows[this.cur.r].cells[this.cur.c] = null; this.dirty(this.cur.r); this.save(); }
  }
  toggleV(on) {
    if (!this.requireWrite()) return;
    const { r, c } = this.cur;
    if (c === 0) { toast('左端（母線）には縦線は不要です。縦線はカーソルの<b>左側</b>に、下の行に向かって引かれます', 'warn'); return; }
    this.snapshot(); this.ensureRows(r + 2);
    this.prog.rows[r].v[c] = on; this.dirty(r); this.dirty(r + 1); this.save();
  }
  deleteCell() {
    if (!this.requireWrite()) return;
    const row = this.prog.rows[this.cur.r];
    if (!row || !row.cells[this.cur.c]) return;
    this.snapshot(); row.cells[this.cur.c] = null; this.dirty(this.cur.r); this.save();
  }
  insertRow() {
    if (!this.requireWrite()) return;
    this.snapshot();
    const r = this.cur.r; const nr = emptyRow();
    if (r > 0) nr.v = this.prog.rows[r - 1].v.slice();
    this.prog.rows.splice(r, 0, nr); nr.dirty = true; this.save();
  }
  deleteRow() {
    if (!this.requireWrite()) return;
    this.snapshot();
    this.prog.rows.splice(this.cur.r, 1); this.ensureRows(this.cur.r + 3);
    if (this.prog.rows[this.cur.r]) this.prog.rows[this.cur.r].dirty = true;
    this.save();
  }

  // ---------- 変換 ----------
  convert(silent = false) {
    const errs = validate(this.prog);
    const hard = errs.filter((e) => !e.warn);
    this.errors = errs;
    if (hard.length) {
      const e = hard[0];
      this.cur = { r: e.r, c: e.c };
      this.scrollToCursor();
      if (!silent) toast(`変換エラー（${hard.length}件）：${e.r + 1}行目 ${e.msg}`, 'err', 5000);
      return false;
    }
    // 空行を詰める（GX同様、回路は上詰め）
    const rows = this.prog.rows;
    const kept = [];
    const rungs = findRungs(rows);
    for (const { s, e } of rungs) for (let r = s; r <= e; r++) { rows[r].dirty = false; kept.push(rows[r]); }
    const oldR = this.cur.r;
    this.prog.rows = kept;
    for (let i = 0; i < 4; i++) this.prog.rows.push(emptyRow());
    this.cur = { r: Math.min(oldR, kept.length), c: 0 };
    this.emit('convert');
    if (!silent) {
      const w = errs.filter((x) => x.warn);
      toast(`変換完了（${countSteps(this.prog)}ステップ）` + (w.length ? `<br>⚠ ${w[0].msg}` : ''), w.length ? 'warn' : 'ok');
    }
    this.save();
    return true;
  }

  startMonitor() {
    const o = this.online;
    if (!o.conn.tested) { toast('PLCと接続されていません。<b>オンライン → 接続先指定</b>で通信テストを行ってください', 'err', 5000); return; }
    if (!o.connectedNow()) { toast('PLCとの通信ができません。ケーブル接続を確認してください', 'err'); return; }
    if (this.hasDirty()) { toast('未変換の回路があります。<b>F4</b>で変換してください', 'warn'); return; }
    if (!o.plcProgram || !programsEqual(o.plcProgram, this.prog)) {
      confirmBox('モニタ', 'PLCのプログラムとエディタのプログラムが一致しません。<br>このままではモニタできません。<br><br>・現場のPLCが最新なら <b>PLC読出</b><br>・エディタが最新なら <b>PLC書込</b><br>を行ってください。<br>（違いは <b>PLCとの照合</b> で確認できます）', ['照合する', '閉じる'])
        .then((i) => { if (i === 0) verifyWithPLC(this); });
      return;
    }
    this.mode = 'monitor';
    this.monitorOn = true;
    this.emit('monitor');
    toast('モニタ開始：導通している接点・ONしているコイルが<b style="color:#36f">青</b>で表示されます', 'ok');
  }

  // ---------- 入力 ----------
  cellAt(e) {
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    const c = Math.floor((x - GUT) / this.CW), r = Math.floor((y - TOP) / RH);
    return { r: Math.max(0, r), c: Math.max(0, Math.min(OUTCOL, c)) };
  }
  onMouse(e) {
    const p = this.cellAt(e);
    this.cur = p; this.ensureRows(p.r + 3);
    this.wrap.focus();
  }
  onDbl(e) {
    const p = this.cellAt(e);
    const cell = this.prog.rows[p.r]?.cells[p.c];
    if (this.mode === 'monitor') {
      const dev = cell && (cell.d || (cell.t === 'CMP' ? cell.a : cell.ops && cell.ops[cell.ops.length - 1]));
      if (!dev) return;
      const d = parseDev(dev);
      if (e.shiftKey && d && cell.d && !['T', 'C'].includes(d.type) && !(cell.t === 'OUT' && (d.type === 'T' || d.type === 'C'))) {
        this.toggleDevice(d.name);
      } else openCurChange(this, dev);
      return;
    }
    if (cell && cell.t !== 'H') {
      const mn = cell.t === 'NC' ? 'LDI' : cell.t === 'OUT' ? 'OUT' : isOutputCell(cell) ? 'SET' : 'LD';
      this.openInput(mn, cellText(cell));
    } else this.openInput('LD');
  }

  toggleDevice(name) {
    const plc = this.online.plc;
    const v = plc.getBit(name) ? 0 : 1;
    this.setDevice(name, v);
  }
  setDevice(name, v, isWord = false) {
    const plc = this.online.plc;
    const d = parseDev(name);
    if (!d) return;
    if (isWord) plc.setWord(d, v); else plc.setBit(d, v);
    this.emit('curChange:' + d.name);
    if (d.type === 'X' && this.lastInputs && d.name in this.lastInputs) {
      toast(`${d.name} を${v ? 'ON' : 'OFF'}しましたが、Xは入力ユニットから毎スキャン取り込まれるため、すぐ実際の入力状態に戻ります（実機と同じ）。<br>入力は操作パネルやセンサで変化させましょう。`, 'warn', 6000);
    } else if (d.type === 'Y' && this.online.running()) {
      toast(`${d.name} を変更しました。ただしラダーで ${d.name} のコイルが動いていると次のスキャンで上書きされます。<br>⚠ 実機では出力の強制変更で設備が突然動くことがあります。周囲の安全を必ず確認！`, 'warn', 6000);
    }
  }

  onKey(e) {
    const k = e.key;
    const ctrl = e.ctrlKey || e.metaKey;
    const fkeys = /^F\d+$/.test(k);
    if (fkeys || (ctrl && ['z', 'y', 'f'].includes(k.toLowerCase()))) e.preventDefault();
    if (k === 'F2') { e.shiftKey ? this.setMode('read') : this.setMode('write'); return; }
    if (k === 'F3') { ctrl ? this.setMode('write') : this.startMonitor(); return; }
    if (k === 'F4') { if (e.shiftKey && e.altKey) onlineChange(this); else this.convert(); return; }
    if (k === 'F5') { ctrl ? (this.showComments = !this.showComments) : this.openInput(e.shiftKey ? 'OR' : 'LD'); return; }
    if (k === 'F6') { this.openInput(e.shiftKey ? 'ORI' : 'LDI'); return; }
    if (k === 'F7') { this.openInput(e.shiftKey ? 'LDP' : 'OUT'); return; }
    if (k === 'F8') { this.openInput(e.shiftKey ? 'LDF' : 'SET'); return; }
    if (k === 'F9') { ctrl ? this.delH() : e.shiftKey ? this.toggleV(true) : this.placeH(); return; }
    if (k === 'F10') { if (ctrl) this.toggleV(false); return; }
    if (ctrl && k.toLowerCase() === 'z') { this.doUndo(); return; }
    if (ctrl && k.toLowerCase() === 'y') { this.doRedo(); return; }
    if (ctrl && k.toLowerCase() === 'f') { openSearch(this); return; }
    const mv = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[k];
    if (mv) {
      e.preventDefault();
      this.cur.r = Math.max(0, this.cur.r + mv[0]);
      this.cur.c = Math.max(0, Math.min(OUTCOL, this.cur.c + mv[1]));
      this.ensureRows(this.cur.r + 3);
      this.scrollToCursor();
      return;
    }
    if (k === 'Home') { this.cur.c = 0; e.preventDefault(); return; }
    if (k === 'End') { this.cur.c = OUTCOL; e.preventDefault(); return; }
    if (k === 'Insert' && e.shiftKey) { this.insertRow(); return; }
    if (k === 'Delete' && e.shiftKey) { this.deleteRow(); return; }
    if (k === 'Delete') { this.deleteCell(); return; }
    if (k === 'Enter') {
      e.preventDefault();
      const cell = this.prog.rows[this.cur.r]?.cells[this.cur.c];
      if (this.mode === 'monitor') { if (cell && cell.d) openCurChange(this, cell.d); return; }
      this.openInput(cell && isOutputCell(cell) ? (cell.t === 'OUT' ? 'OUT' : 'SET') : 'LD', cell && cell.t !== 'H' ? cellText(cell) : '');
      return;
    }
    if (!ctrl && !e.altKey && k.length === 1 && /[a-zA-Z0-9=<>+\-]/.test(k) && this.mode === 'write') {
      e.preventDefault();
      this.openInput(this.cur.c === OUTCOL ? 'OUT' : 'LD', k);
    }
  }

  scrollToCursor() {
    const y = TOP + this.cur.r * RH, w = this.wrap;
    if (y < w.scrollTop) w.scrollTop = y - 10;
    else if (y + RH > w.scrollTop + w.clientHeight) w.scrollTop = y + RH - w.clientHeight + 10;
    const x = GUT + this.cur.c * this.CW;
    if (x < w.scrollLeft) w.scrollLeft = x - 10;
    else if (x + this.CW > w.scrollLeft + w.clientWidth) w.scrollLeft = x + this.CW - w.clientWidth + 10;
  }

  // ---------- プロジェクト ----------
  async newProject() {
    const i = await confirmBox('新規作成', '編集中のプログラムを消去して新規作成しますか？');
    if (i !== 0) return;
    this.snapshot();
    const p = newProgram(16); p.comments = { ...DEFAULT_COMMENTS };
    this.loadProgram(p, { keepUndo: true });
  }
  exportFile() {
    const blob = new Blob([JSON.stringify({ format: 'plctrain-ladder', version: 1, program: this.prog }, null, 1)], { type: 'application/json' });
    const a = h('a', { href: URL.createObjectURL(blob), download: 'ladder_' + new Date().toISOString().slice(0, 10) + '.json' });
    document.body.appendChild(a); a.click(); a.remove();
  }
  importFile() {
    const inp = h('input', { type: 'file', accept: '.json' });
    inp.onchange = async () => {
      try {
        const j = JSON.parse(await inp.files[0].text());
        if (!j.program || !j.program.rows) throw new Error('形式が違います');
        this.snapshot(); this.loadProgram(j.program, { keepUndo: true }); toast('読み込みました', 'ok');
      } catch (err) { toast('読み込めませんでした: ' + err.message, 'err'); }
    };
    inp.click();
  }

  // ---------- シミュレーションループ ----------
  loop(now) {
    if (this.destroyed) return;
    let dt = Math.min(100, now - this.last);
    this.last = now;
    this.acc += dt;
    const o = this.online;
    const TICK = 10;
    while (this.acc >= TICK) {
      this.acc -= TICK;
      const x = this.wiring.inputs();
      this.lastInputs = x;
      for (const k in x) o.plc.setBit(k, x[k]);
      if (o.running()) o.plc.scan(TICK);
      const act = this.wiring.actuators((d) => (o.running() ? !!o.plc.getBit(d) : false));
      this.machine.step(TICK, act);
      if (o.running()) for (const d of ['Y20', 'Y21', 'Y22', 'Y23', 'Y24', 'Y25']) if (o.plc.getBit(d)) this.emit('on:' + d);
    }
    this.draw();
    this.machineView.draw();
    this.plcView.update();
    this.updateStatus();
    this.raf = requestAnimationFrame(this.loop);
  }

  updateStatus() {
    const o = this.online;
    const modeName = { write: '書込モード', read: '読出モード', monitor: 'モニタ中' }[this.mode];
    const conn = o.conn.tested ? (o.conn.iface === 'USB' ? '接続先: USB' : `接続先: Ethernet ${o.conn.plcIp}`) : '接続先: 未設定';
    const plcSt = !o.plcProgram ? 'PLC: プログラムなし' : o.running() ? 'PLC: RUN' : 'PLC: STOP';
    const html = `<span class="st-mode m-${this.mode}">${modeName}</span><span>${conn}</span><span>${plcSt}</span>` +
      `<span>${this.hasDirty() ? '<b class="warn">未変換あり</b>' : '変換済'}</span><span>${countSteps(this.prog)} ステップ</span>` +
      `<span>スキャンタイム ${o.running() ? (o.plc.scanTimeMs + 9.5).toFixed(1) + 'ms' : '-'}</span><span>カーソル ${this.cur.r + 1}行 ${this.cur.c + 1}列</span>`;
    if (html !== this._st) { this.status.innerHTML = html; this._st = html; }
    const t = `MAIN [PRG] ${modeName}${this.hasDirty() ? ' *' : ''}`;
    if (t !== this.tabTitle.textContent) this.tabTitle.textContent = t;
  }

  // ---------- 描画 ----------
  draw() {
    const avail = this.wrap.clientWidth - GUT - 14;
    this.CW = Math.max(48, Math.min(CW0, Math.floor(avail / COLS)));
    const rows = this.prog.rows;
    const nRows = rows.length + 1;
    const W = GUT + COLS * this.CW + 12, H = TOP + nRows * RH + 20;
    const dpr = window.devicePixelRatio || 1;
    if (this.canvas.width !== W * dpr || this.canvas.height !== H * dpr) {
      this.canvas.width = W * dpr; this.canvas.height = H * dpr;
      this.canvas.style.width = W + 'px'; this.canvas.style.height = H + 'px';
    }
    const ctx = this.canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
    const mon = this.mode === 'monitor';
    const plc = this.online.plc;
    const BLUE = '#1e5bff';
    const comments = this.prog.comments || {};
    const steps = rungStartSteps(this.prog);
    const errMap = new Map(this.errors.map((e) => [e.r * COLS + e.c, e]));
    const bx = (c) => GUT + c * this.CW;
    const yc = (r) => TOP + r * RH + 26;

    // 行背景
    for (let r = 0; r < rows.length; r++) {
      const y = TOP + r * RH;
      if (rows[r].dirty) { ctx.fillStyle = '#d9d9d9'; ctx.fillRect(GUT, y, COLS * this.CW, RH); }
      if (this.marks.has(r)) { ctx.fillStyle = 'rgba(200,60,220,.18)'; ctx.fillRect(GUT, y, COLS * this.CW, RH); }
      if (steps.has(r)) { ctx.fillStyle = '#555'; ctx.font = '12px monospace'; ctx.textAlign = 'right'; ctx.fillText(String(steps.get(r)), GUT - 8, yc(r) + 4); }
    }
    // 母線
    ctx.strokeStyle = '#000'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(GUT, TOP); ctx.lineTo(GUT, TOP + nRows * RH); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(bx(COLS), TOP); ctx.lineTo(bx(COLS), TOP + rows.length * RH); ctx.stroke();
    ctx.lineWidth = 1.5;

    const label = (txt, x, y, color = '#000') => { ctx.fillStyle = color; ctx.font = '12px "Consolas", monospace'; ctx.textAlign = 'center'; ctx.fillText(txt, x, y); };
    const cmt = (dev, x, y) => {
      if (!this.showComments || !dev) return;
      const s = comments[dev];
      if (!s) return;
      ctx.fillStyle = '#0a7a3a'; ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
      const per = Math.max(5, Math.floor(this.CW / 10.5));
      ctx.fillText(s.slice(0, per), x, y);
      if (s.length > per) ctx.fillText(s.slice(per, per * 2), x, y + 11);
    };
    const wordVal = (op) => {
      const d = parseDev(op);
      if (!d) return '';
      return String(plc.getWord(d));
    };

    for (let r = 0; r < rows.length; r++) {
      const row = rows[r];
      const y = yc(r);
      for (let c = 0; c < COLS; c++) {
        const cell = row.cells[c];
        const x = bx(c);
        if (row.v[c] && c > 0) {
          ctx.strokeStyle = '#000'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, yc(r + 1)); ctx.stroke();
        }
        if (!cell) continue;
        ctx.strokeStyle = '#000';
        const line = (a, b) => { ctx.beginPath(); ctx.moveTo(a, y); ctx.lineTo(b, y); ctx.stroke(); };
        const cx = x + this.CW / 2;
        switch (cell.t) {
          case 'H': line(x, x + this.CW); break;
          case 'NO': case 'NC': case 'P': case 'F': {
            const b1 = x + this.CW * 0.38, b2 = x + this.CW * 0.62;
            const on = mon && (cell.t === 'NC' ? !plc.getBit(cell.d) : !!plc.getBit(cell.d));
            if (on) { ctx.fillStyle = BLUE; ctx.fillRect(b1, y - 9, b2 - b1, 18); }
            line(x, b1); line(b2, x + this.CW);
            ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(b1, y - 10); ctx.lineTo(b1, y + 10); ctx.moveTo(b2, y - 10); ctx.lineTo(b2, y + 10); ctx.stroke(); ctx.lineWidth = 1.5;
            if (cell.t === 'NC') { ctx.beginPath(); ctx.moveTo(b1 - 2, y + 10); ctx.lineTo(b2 + 2, y - 10); ctx.stroke(); }
            if (cell.t === 'P' || cell.t === 'F') {
              ctx.strokeStyle = on ? '#fff' : '#000'; ctx.beginPath();
              const up = cell.t === 'P';
              ctx.moveTo(cx, y + 7); ctx.lineTo(cx, y - 7);
              if (up) { ctx.moveTo(cx - 4, y - 3); ctx.lineTo(cx, y - 7); ctx.lineTo(cx + 4, y - 3); }
              else { ctx.moveTo(cx - 4, y + 3); ctx.lineTo(cx, y + 7); ctx.lineTo(cx + 4, y + 3); }
              ctx.stroke(); ctx.strokeStyle = '#000';
            }
            label(cell.d, cx, y - 14);
            if (mon && /^[TC]\d/.test(cell.d)) label(wordVal(cell.d), cx, y + 22, '#a40');
            else cmt(cell.d, cx, y + 22);
            break;
          }
          case 'CMP': {
            const on = mon && plc.evalContact(cell, true, -1);
            ctx.fillStyle = on ? BLUE : '#fff'; ctx.fillRect(x + 3, y - 9, this.CW - 6, 18);
            ctx.strokeRect(x + 3, y - 9, this.CW - 6, 18);
            ctx.fillStyle = on ? '#fff' : '#000'; ctx.font = '11px monospace'; ctx.textAlign = 'center';
            ctx.fillText(`${cell.op} ${cell.a} ${cell.b}`, cx, y + 4);
            if (mon) label(`${wordVal(cell.a)} : ${parseDev(cell.b) ? wordVal(cell.b) : cell.b}`, cx, y + 22, '#a40');
            else cmt(cell.a, cx, y + 22);
            break;
          }
          case 'OUT': {
            const on = mon && !!plc.getBit(cell.d) || (mon && /^[TC]/.test(cell.d) && this.coilOn(cell.d));
            line(x, cx - 12); line(cx + 12, x + this.CW);
            if (on) { ctx.fillStyle = BLUE; ctx.beginPath(); ctx.ellipse(cx, y, 11, 10, 0, 0, 7); ctx.fill(); }
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(cx + 6, y, 12, Math.PI * 0.75, Math.PI * 1.25); ctx.stroke();
            ctx.beginPath(); ctx.arc(cx - 6, y, 12, -Math.PI * 0.25, Math.PI * 0.25); ctx.stroke();
            ctx.lineWidth = 1.5;
            label(cell.d + (cell.k ? ' ' + cell.k : ''), cx, y - 14);
            if (mon && cell.k) label(wordVal(cell.d), cx, y + 22, '#a40');
            else cmt(cell.d, cx, y + 22);
            break;
          }
          default: { // SET/RST/PLS/FN
            const txt = cell.t === 'FN' ? `${cell.name} ${cell.ops.join(' ')}` : `${cell.t} ${cell.d}`;
            ctx.font = '12px monospace';
            const tw = Math.max(this.CW - 10, ctx.measureText(txt).width + 18);
            const x2 = x + this.CW - 2, x1 = x2 - tw;
            ctx.fillStyle = row.dirty ? '#d9d9d9' : '#fff'; ctx.fillRect(x1 - 2, y - 12, tw + 4, 24);
            line(x1 - 2, x1 + 1);
            const on = mon && cell.t === 'SET' && !!plc.getBit(cell.d);
            if (on) { ctx.fillStyle = 'rgba(30,91,255,.18)'; ctx.fillRect(x1, y - 10, tw, 20); }
            ctx.lineWidth = 2; ctx.beginPath();
            ctx.moveTo(x1 + 5, y - 10); ctx.lineTo(x1, y - 10); ctx.lineTo(x1, y + 10); ctx.lineTo(x1 + 5, y + 10);
            ctx.moveTo(x2 - 5, y - 10); ctx.lineTo(x2, y - 10); ctx.lineTo(x2, y + 10); ctx.lineTo(x2 - 5, y + 10);
            ctx.stroke(); ctx.lineWidth = 1.5;
            ctx.fillStyle = '#000'; ctx.textAlign = 'center'; ctx.fillText(txt, (x1 + x2) / 2, y + 4);
            if (mon && cell.t === 'FN') label(cell.ops.filter((o) => parseDev(o)).map((o) => `${o}=${wordVal(o)}`).join(' '), (x1 + x2) / 2, y + 22, '#a40');
            else if (mon && cell.t !== 'FN' && cell.d) label(`${cell.d}=${plc.getBit(cell.d) ? 'ON' : 'OFF'}`, (x1 + x2) / 2, y + 22, '#a40');
            else cmt(cell.d || (cell.ops && cell.ops[cell.ops.length - 1]), (x1 + x2) / 2, y + 22);
          }
        }
        const er = errMap.get(r * COLS + c);
        if (er) { ctx.strokeStyle = er.warn ? '#e90' : '#e11'; ctx.lineWidth = 2.5; ctx.strokeRect(x + 2, TOP + r * RH + 2, this.CW - 4, RH - 4); ctx.lineWidth = 1.5; }
      }
    }
    // END
    const ey = yc(rows.length);
    ctx.strokeStyle = '#000';
    ctx.beginPath(); ctx.moveTo(GUT, ey); ctx.lineTo(bx(COLS) - 70, ey); ctx.stroke();
    ctx.lineWidth = 2; ctx.strokeRect(bx(COLS) - 70, ey - 10, 66, 20); ctx.lineWidth = 1.5;
    ctx.fillStyle = '#000'; ctx.textAlign = 'center'; ctx.font = 'bold 12px monospace'; ctx.fillText('END', bx(COLS) - 37, ey + 4);
    ctx.font = '12px monospace'; ctx.textAlign = 'right'; ctx.fillStyle = '#555'; ctx.fillText(String(steps.get('END')), GUT - 8, ey + 4);

    // カーソル
    const { r, c } = this.cur;
    ctx.strokeStyle = this.mode === 'monitor' ? '#f60' : '#0040ff'; ctx.lineWidth = 2.5;
    ctx.strokeRect(bx(c) + 1, TOP + r * RH + 1, this.CW - 2, RH - 2); ctx.lineWidth = 1.5;
  }

  coilOn(dev) {
    const d = parseDev(dev); if (!d) return false;
    return d.type === 'T' ? !!this.online.plc.mem.TC[d.n] : d.type === 'C' ? !!this.online.plc.mem.CC[d.n] : false;
  }

  // レッスン用：変換済みかつエラーなしのプログラムか
  isConvertedOk() { return !this.hasDirty() && validate(this.prog).filter((e) => !e.warn).length === 0 && findRungs(this.prog.rows).length > 0; }
}

export { RH };
