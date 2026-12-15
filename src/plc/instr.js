// 命令入力（回路入力ダイアログ）の解析と、ラダー定義用の簡易ビルダー
import { parseDev, parseOperand, FN_DEFS, COLS, OUTCOL, emptyRow, isBitType } from './plc.js';

const CONTACT_MN = {
  LD: ['NO', 'series'], AND: ['NO', 'series'], LDI: ['NC', 'series'], ANI: ['NC', 'series'],
  OR: ['NO', 'parallel'], ORI: ['NC', 'parallel'],
  LDP: ['P', 'series'], ANDP: ['P', 'series'], ORP: ['P', 'parallel'],
  LDF: ['F', 'series'], ANDF: ['F', 'series'], ORF: ['F', 'parallel'],
};
const CMP_RE = /^(LD|AND|OR)?(=|<>|>=|<=|>|<)$/;

// 命令一覧（命令一覧ウィンドウとインテリセンスで使う）
// [命令, 分類, 書き方, 説明, ショートカット]
export const INSTR_LIST = [
  ['LD', '接点', 'LD X0', '回路の始まりのa接点（ONで導通）', 'F5'],
  ['LDI', '接点', 'LDI X1', '回路の始まりのb接点（OFFで導通）', 'F6'],
  ['AND', '接点', 'AND X2', '直列につなぐa接点（入力ダイアログでは LD と同じ）', ''],
  ['ANI', '接点', 'ANI X3', '直列につなぐb接点（入力ダイアログでは LDI と同じ）', ''],
  ['OR', '接点', 'OR Y20', '上の回路に並列につなぐa接点（自己保持など）', 'Shift+F5'],
  ['ORI', '接点', 'ORI M0', '上の回路に並列につなぐb接点', 'Shift+F6'],
  ['LDP', '接点', 'LDP X0', '立上りパルス：OFF→ONの1スキャンだけ導通', 'Shift+F7'],
  ['LDF', '接点', 'LDF X0', '立下りパルス：ON→OFFの1スキャンだけ導通', 'Shift+F8'],
  ['ANDP', '接点', 'ANDP X0', '直列の立上りパルス接点', ''],
  ['ANDF', '接点', 'ANDF X0', '直列の立下りパルス接点', ''],
  ['ORP', '接点', 'ORP X0', '並列の立上りパルス接点', ''],
  ['ORF', '接点', 'ORF X0', '並列の立下りパルス接点', ''],
  ['LD=', '比較', 'LD= D0 K5', '2つの値が等しいとき導通（AND= / OR= もあり）', ''],
  ['LD<>', '比較', 'LD<> D0 K5', '2つの値が等しくないとき導通', ''],
  ['LD>', '比較', 'LD> D0 K5', 'D0 が K5 より大きいとき導通', ''],
  ['LD>=', '比較', 'LD>= D0 D10', 'D0 が D10 以上のとき導通', ''],
  ['LD<', '比較', 'LD< D0 K5', 'D0 が K5 より小さいとき導通', ''],
  ['LD<=', '比較', 'LD<= D0 K5', 'D0 が K5 以下のとき導通', ''],
  ['OUT', '出力', 'OUT Y20', 'コイル：回路が導通している間ON', 'F7'],
  ['OUT T', '出力', 'OUT T0 K30', 'タイマ：導通が続くと設定時間後に接点ON（100ms単位：K30＝3.0秒）', 'F7'],
  ['OUT C', '出力', 'OUT C0 K5', 'カウンタ：OFF→ONの回数を数え、設定値で接点ON（RSTで0に戻す）', 'F7'],
  ['SET', '出力', 'SET M0', 'ONにして保持（回路がOFFになってもONのまま）', 'F8'],
  ['RST', '出力', 'RST M0', 'OFFにする／タイマ・カウンタの現在値を0にする', 'F8'],
  ['PLS', '出力', 'PLS M1', '回路がONになった1スキャンだけON', 'F8'],
  ['PLF', '出力', 'PLF M1', '回路がOFFになった1スキャンだけON', 'F8'],
  ['MOV', '応用：転送', 'MOV K10 D0', '値を転送（K10 を D0 へ）。MOVP は立上りの1回だけ実行', 'F8'],
  ['BMOV', '応用：転送', 'BMOV D0 D100 K5', 'ブロック転送：D0〜D4 の5個を D100〜D104 へ', 'F8'],
  ['FMOV', '応用：転送', 'FMOV K0 D0 K10', '同じ値を一括転送：D0〜D9 の10個を0にする', 'F8'],
  ['ZRST', '応用：転送', 'ZRST M0 M99', '範囲を一括リセット（M0〜M99 をOFF、D0 D9 なら0にする）', 'F8'],
  ['+', '応用：四則', '+ D0 K1 D0', '加算：D0＋1 を D0 へ（ADD も同じ）', 'F8'],
  ['-', '応用：四則', '- D0 K1 D0', '減算：D0−1 を D0 へ（SUB も同じ）', 'F8'],
  ['*', '応用：四則', '* D0 K2 D10', '乗算：D0×2 を D10 へ（MUL も同じ）', 'F8'],
  ['/', '応用：四則', '/ D0 K3 D10', '除算：D0÷3 の商を D10、余りを D11 へ（DIV も同じ）', 'F8'],
  ['INC', '応用：四則', 'INC D0', 'D0 に1を足す。カウントアップには INCP（立上りで1回）を使う', 'F8'],
  ['DEC', '応用：四則', 'DEC D0', 'D0 から1を引く。DECP は立上りで1回', 'F8'],
];
// 「P」付き（立上りで1回だけ実行）が使える応用命令
export const P_OK = ['MOV', 'BMOV', 'FMOV', 'ZRST', '+', '-', '*', '/', 'INC', 'DEC', 'ADD', 'SUB', 'MUL', 'DIV'];

export const MN_HELP = [
  ['LD / AND  X0', 'a接点（直列）  [F5]'],
  ['LDI / ANI  X1', 'b接点（直列）  [F6]'],
  ['OR  Y20', 'a接点（並列）  [Shift+F5]'],
  ['ORI  M0', 'b接点（並列）  [Shift+F6]'],
  ['LDP / LDF  X0', '立上り / 立下りパルス接点'],
  ['OUT  Y20', 'コイル  [F7]'],
  ['OUT  T0 K30', 'タイマ（100ms単位: K30=3.0秒）'],
  ['OUT  C0 K5', 'カウンタ（5回で接点ON）'],
  ['SET  M0  /  RST  M0', 'セット / リセット  [F8]'],
  ['PLS  M1', '1スキャンだけONするパルス'],
  ['MOV  K10 D0', '数値転送  [F8]'],
  ['INC  D0  /  + D0 K1 D0', '加算'],
  ['LD=  D0 K5  /  LD>= ...', '比較接点'],
];

function err(msg) { return { ok: false, err: msg }; }

function needBit(tok, kind = '接点') {
  const d = parseDev(tok);
  if (!d) return [null, `デバイス「${tok || ''}」が正しくありません（例: X0, Y20, M0, T0）`];
  if (!isBitType(d.type)) return [null, `${d.name} はワードデバイスです。${kind}には使えません`];
  return [d, null];
}

export function parseInstr(text, defaultMn = 'LD') {
  const toks = String(text || '').trim().toUpperCase().split(/\s+/).filter(Boolean);
  if (!toks.length) return err('命令を入力してください');
  let mn = toks[0];
  const known = CONTACT_MN[mn] || CMP_RE.test(mn) || ['OUT', 'SET', 'RST', 'PLS', 'PLF'].includes(mn) || FN_DEFS[mn] !== undefined;
  if (!known) { mn = defaultMn; } else toks.shift();

  if (CONTACT_MN[mn]) {
    const [t, place] = CONTACT_MN[mn];
    const [d, e] = needBit(toks[0]);
    if (e) return err(e);
    return { ok: true, place, cell: { t, d: d.name } };
  }
  const cm = mn.match(CMP_RE);
  if (cm) {
    const place = cm[1] === 'OR' ? 'parallel' : 'series';
    const a = parseOperand(toks[0]), b = parseOperand(toks[1]);
    if (!a || !b) return err('比較命令は2つのオペランドが必要です（例: LD= D0 K5）');
    return { ok: true, place, cell: { t: 'CMP', op: cm[2], a: a.name, b: b.name } };
  }
  if (mn === 'OUT') {
    const d = parseDev(toks[0]);
    if (!d) return err(`デバイス「${toks[0] || ''}」が正しくありません`);
    if (d.type === 'X') return err('X（入力）はコイルにできません。入力はセンサやスイッチで決まります');
    if (d.type === 'SM') return err('特殊リレーSMは出力に使えません');
    if (d.type === 'T' || d.type === 'C') {
      const k = parseOperand(toks[1]);
      if (!k || !(k.type === 'K' || k.type === 'D')) return err(`${d.type === 'T' ? 'タイマ' : 'カウンタ'}は設定値が必要です（例: OUT ${d.name} K30）`);
      if (k.type === 'K' && k.value <= 0) return err('設定値は1以上にしてください');
      return { ok: true, place: 'out', cell: { t: 'OUT', d: d.name, k: k.name } };
    }
    if (!isBitType(d.type)) return err(`${d.name} はワードデバイスです。数値は MOV 命令で扱います`);
    return { ok: true, place: 'out', cell: { t: 'OUT', d: d.name } };
  }
  if (mn === 'SET' || mn === 'RST' || mn === 'PLS' || mn === 'PLF') {
    const d = parseDev(toks[0]);
    if (!d) return err(`デバイス「${toks[0] || ''}」が正しくありません`);
    if (d.type === 'X') return err('X（入力）は書き換えできません');
    if (mn !== 'RST' && !['Y', 'M', 'L', 'B'].includes(d.type)) return err(`${mn} に使えるのは Y, M, L, B です`);
    return { ok: true, place: 'out', cell: { t: mn, d: d.name } };
  }
  if (FN_DEFS[mn] !== undefined) {
    const n = FN_DEFS[mn];
    const ops = toks.slice(0, n);
    if (ops.length < n) return err(`${mn} はオペランドが${n}個必要です`);
    for (let i = 0; i < n; i++) {
      const o = parseOperand(ops[i]);
      if (!o) return err(`オペランド「${ops[i]}」が正しくありません`);
      const base = mn.replace(/P$/, '');
      const isDst = ['BMOV', 'FMOV'].includes(base) ? i === 1 : (base === 'MOV' && i === 1) || /^(INC|DEC)$/.test(base) || (n === 3 && i === 2);
      if (['BMOV', 'FMOV'].includes(base) && i === 2 && !['K', 'D'].includes(o.type)) return err('転送する個数（n）は K（例: K5）か D で指定します');
      if (['BMOV', 'FMOV'].includes(base) && i === 1 && o.type !== 'D') return err('転送先は D（データレジスタ）で指定します');
      if (isDst && o.type === 'K') return err('転送先（書き込み先）に定数Kは指定できません');
      ops[i] = o.name;
    }
    return { ok: true, place: 'out', cell: { t: 'FN', name: mn, ops } };
  }
  return err('命令を認識できません');
}

export function cellText(c) {
  if (!c) return '';
  switch (c.t) {
    case 'NO': return 'LD ' + c.d;
    case 'NC': return 'LDI ' + c.d;
    case 'P': return 'LDP ' + c.d;
    case 'F': return 'LDF ' + c.d;
    case 'CMP': return 'LD' + c.op + ' ' + c.a + ' ' + c.b;
    case 'OUT': return 'OUT ' + c.d + (c.k ? ' ' + c.k : '');
    case 'SET': case 'RST': case 'PLS': case 'PLF': return c.t + ' ' + c.d;
    case 'FN': return c.name + ' ' + c.ops.join(' ');
    default: return '';
  }
}

// ---- 教材用プログラムビルダー ----
// tok: 'X0' a接点, '/X1' b接点, '^X0' 立上り, '_X0' 立下り, '-' 横線, null 空,
//      '[>= D0 K5]' 比較, 'OUT Y20' など出力命令
function tok(s) {
  if (s === null || s === undefined || s === '') return null;
  if (s === '-') return { t: 'H' };
  if (s[0] === '[') { const r = parseInstr('LD' + s.slice(1, -1).trim().replace(/^(\S+)/, '$1')); return r.cell; }
  if (s[0] === '/') return { t: 'NC', d: s.slice(1) };
  if (s[0] === '^') return { t: 'P', d: s.slice(1) };
  if (s[0] === '_') return { t: 'F', d: s.slice(1) };
  if (/\s/.test(s)) { const r = parseInstr(s); if (!r.ok) throw new Error(s + ': ' + r.err); return r.cell; }
  return { t: 'NO', d: s };
}

// row(['X0','/X1','OUT Y20'], [1]) : 最後のトークンが出力なら右端に置き、間を横線で埋める
// v: この行から次の行へ縦線を引く列番号（列の左端）
export function R(tokens, v = []) {
  const row = emptyRow();
  const cells = tokens.map(tok);
  const last = cells[cells.length - 1];
  const isOut = last && ['OUT', 'SET', 'RST', 'PLS', 'PLF', 'FN'].includes(last.t);
  const contacts = isOut ? cells.slice(0, -1) : cells;
  contacts.forEach((c, i) => { row.cells[i] = c; });
  if (isOut) {
    for (let i = contacts.length; i < OUTCOL; i++) row.cells[i] = { t: 'H' };
    row.cells[OUTCOL] = last;
  }
  for (const c of v) row.v[c] = true;
  return row;
}

// 出力列にだけ並列出力を置く行（縦線は上の行の v[OUTCOL] で指定）
export function RO(outTok, fromCol = OUTCOL, v = []) {
  const row = emptyRow();
  for (let i = fromCol; i < OUTCOL; i++) row.cells[i] = { t: 'H' };
  row.cells[OUTCOL] = tok(outTok);
  for (const c of v) row.v[c] = true;
  return row;
}

export function P(rows, comments = {}, pad = 12) {
  const out = rows.map((r) => r);
  for (let i = 0; i < pad; i++) out.push(emptyRow());
  return { rows: out, comments: { ...comments } };
}

export { COLS, OUTCOL };
