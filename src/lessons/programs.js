// 教材で使うラダープログラム
import { R, RO, P } from '../plc/instr.js';
import { OUTCOL } from '../plc/plc.js';
import { DEFAULT_COMMENTS } from '../sim/machine.js';

const C = (extra = {}) => ({ ...DEFAULT_COMMENTS, ...extra });

// 自己保持で運転灯を点ける最小プログラム
export const PROG_RUNLAMP = () => P([
  R(['X0', 'X1', 'X2', 'OUT M0'], [1]),
  R(['M0']),
  R(['M0', 'OUT Y22']),
], C({ M0: '運転中' }));

// 装置の自動運転プログラム（完成版）
export const PROG_AUTO = () => P([
  R(['X0', 'X1', 'X2', '/X6', 'OUT M0'], [1]),
  R(['M0']),
  R(['M0', 'OUT Y22']),
  R(['M0', '^X3', 'SET M10']),
  R(['M10', 'X4', 'SET M11']),
  R(['M10', '/M11', 'OUT Y21']),
  R(['M10', 'M11', 'X5', 'RST M10'], [OUTCOL]),
  RO('RST M11'),
  R(['M0', '/M10', 'X5', 'OUT Y20']),
  R(['M0', '/X7', 'OUT Y24']),
  R(['X6', 'SM412', 'OUT Y23'], [1]),
  R(['X7']),
], C({ M0: '運転中', M10: '押出し工程中', M11: '前進完了', SM412: '1秒クロック' }));

// 現場で改造された版（照合・読出の演習用）：ブザーが追加されている
export const PROG_AUTO_MODIFIED = () => {
  const p = PROG_AUTO();
  const rows = p.rows.filter((r) => r.cells.some(Boolean));
  rows.push(R(['X6', 'OUT Y25']));
  return P(rows, { ...p.comments });
};

// タイマ（起動予告ブザー）
export const PROG_TIMER = () => P([
  R(['X0', 'X1', 'X2', 'OUT M0'], [1]),
  R(['M0']),
  R(['M0', 'OUT T0 K30']),
  R(['M0', '/T0', 'OUT Y25']),
  R(['T0', 'OUT Y20']),
  R(['M0', 'OUT Y22']),
], C({ M0: '運転中', T0: '起動予告3秒' }));

// カウント（データ）
export const PROG_COUNT = () => P([
  R(['X0', 'X1', 'X2', 'OUT M0'], [1]),
  R(['M0']),
  R(['M0', 'OUT Y20']),
  R(['M0', 'OUT Y22']),
  R(['^XA', 'INCP D0']),
  R(['[>= D0 K3]', 'OUT Y23']),
  R(['X9', 'MOV K0 D0']),
  R(['M20', 'OUT Y25']),
  R(['SM400', 'MOV K123 D10']),
], C({ M0: '運転中', D0: '投入数', D10: '機種番号', M20: 'テストモード' }));

// バグ入り：停止PBをb接点で書いてしまった
export const PROG_BUG_STOP = () => P([
  R(['X0', '/X1', 'X2', 'OUT M0'], [1]),
  R(['M0']),
  R(['M0', 'OUT Y22']),
  R(['M0', 'X5', 'OUT Y20']),
], C({ M0: '運転中' }));

// バグ入り：同じ出力Y20を2か所で書いている（二重コイル）
export const PROG_DOUBLE = () => P([
  R(['X0', 'X1', 'X2', 'OUT M0'], [1]),
  R(['M0']),
  R(['M0', 'OUT Y22']),
  R(['M0', 'X8', 'X5', 'OUT Y20']),
  R(['/X8', 'X9', 'X5', 'OUT Y20']),
], C({ M0: '運転中' }));

// 設定値（D10 ロット数）を現場で入れて使っている装置。プログラムだけでは復旧できない例
export const PROG_SETTING = () => P([
  R(['X0', 'X1', 'X2', '/X6', 'OUT M0'], [1]),
  R(['M0']),
  R(['M0', 'OUT Y22']),
  R(['M0', '^X3', 'SET M10']),
  R(['M10', 'X4', 'SET M11']),
  R(['M10', '/M11', 'OUT Y21']),
  R(['M10', 'M11', 'X5', 'RST M10'], [OUTCOL]),
  RO('RST M11'),
  R(['M0', '/M10', 'X5', '/M30', 'OUT Y20']),
  R(['M10', '^X4', 'INCP D100']),
  R(['[>= D100 D10]', 'OUT M30']),
  R(['X9', 'MOV K0 D100']),
  R(['M0', '/X7', 'OUT Y24']),
  R(['X6', 'SM412', 'OUT Y23'], [1]),
  R(['X7']),
], C({ M0: '運転中', M10: '押出し工程中', M11: '前進完了', M30: 'ロット完了', D10: 'ロット数設定', D100: '生産数', SM412: '1秒クロック' }));
