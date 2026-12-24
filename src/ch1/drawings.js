// 第1章：制御盤の図面（展開接続図・単線結線図）と配線表。
// 線番は「同じ電位の線は同じ番号」の考え方で、テスターの端子（TP）の node 名をそのまま使う。
import { h, win } from '../ui.js';
import { TP } from './hw.js';

// 物理的に同じ線（同電位）なのに TP の node 名が別のもの
const ALIAS = { MCA1: 'THR96', MCA2: 'L21' };
export const nodeKey = (n) => ALIAS[n] || n;

export const NODE_DESC = {
  S0: '受電 S相（ELB一次側）', T0: '受電 T相（ELB一次側）', S1: 'ELB二次側の母線 S相', T1: 'ELB二次側の母線 T相',
  IS: 'インバータ電源 S相（CP3二次側）', IT: 'インバータ電源 T相（CP3二次側）', V: 'インバータ出力 V相 → M1', W: 'インバータ出力 W相 → M1',
  U2: 'ポンプM2の動力線 U2（MC1・THRを通ったR相）', V2: 'ポンプM2の動力線 V2（S相）', W2: 'ポンプM2の動力線 W2（T相）',
  R0: '受電 AC200V 3φ（ELB一次側）。ELBを切っても電気が来ている', R1: 'ELB二次側の母線 R1・S1・T1。CP1・CP3・MC1の一次側へ',
  L11: '制御電源 AC200V（CP1二次側・ノイズフィルタ経由）', L21: '制御電源 AC200V（CP1二次側）の他方。MC1のA2もここ',
  IR: 'インバータ電源（CP3二次側）R・S・T', U: 'インバータ出力 U・V・W → コンベアモータM1',
  P: '24V電源 +V（CP2の一次側）', N: '0V（24V電源 −V）。センサ青線・リレーA2・電磁弁−の戻り',
  P2: 'I/O用 +24V（CP2二次側）。入力COM・センサ茶線・ヒューズF1へ', COMO: '出力ユニットのCOM（+24V、ヒューズF1の二次側）',
  THR95: 'CR2の接点 → サーマルTHRの95', THR96: 'THRの96 → 電磁接触器MC1のコイルA1',
  STF: 'インバータ運転指令（STF）。CR1の接点でSDとつなぐ', SD: 'インバータ制御端子の共通（SD）', PE: '接地（アース）',
};
const IO_NAME = { X0: '運転PB', X1: '停止PB（b接点）', X2: '非常停止（b接点）', X3: '到着センサPH1', X4: '前進端SW1', X5: '後退端SW2', X6: 'インバータ異常', X7: 'ポンプ過負荷（THR）', X8: '自動/手動SS', X9: 'リセットPB', XA: '投入センサPH2', Y20: 'CR1（コンベア運転）', Y21: '電磁弁SOL1（シリンダ前進）', Y22: '運転灯', Y23: '異常灯', Y24: 'CR2（ポンプ）', Y25: 'ブザー' };
export const descOf = (n) => NODE_DESC[n] || (IO_NAME[n] ? `${n}：${IO_NAME[n]} の信号線` : '');

// ---- 図面データ ----
// item: k=種類, n=この部品の左側の線の線番, tp=テスト端子ID, label/sub=表記
// k: t 端子 / no a接点 / nc b接点 / cb ブレーカ / coil コイル / box 機器 / lamp ランプ / motor モータ / fuse ヒューズ / sensor センサ
const SHEETS = [
  {
    id: 'main', title: '① 主回路（単線結線図）',
    note: '動力（AC200V 3相）の流れ。線の「///」は3本の線をまとめて1本で描いていることを表します（単線結線図）。',
    left: 'ELB二次側 母線（R1・S1・T1）', right: null, phase: 3,
    rungs: [
      { noLeft: true, items: [{ k: 't', tp: 'ELB_R0', label: '受電 R0・S0・T0' }, { k: 'cb', n: 'R0', label: 'ELB', sub: '漏電遮断器' }, { k: 't', n: 'R1', tp: 'ELB_R1', label: 'R1・S1・T1' }], end: 'R1', endLabel: '→ 母線へ' },
      { items: [{ k: 't', n: 'R1', tp: 'CP3_R1', label: 'CP3 一次' }, { k: 'cb', n: 'R1', label: 'CP3', sub: '3P' }, { k: 't', n: 'IR', tp: 'CP3_R', label: 'CP3 二次' }, { k: 'box', n: 'IR', label: 'INV', sub: 'インバータ', w: 70 }, { k: 't', n: 'U', tp: 'INV_U', label: 'U・V・W' }, { k: 't', n: 'U', tp: 'TB2_U1', label: 'TB2 U1' }, { k: 'motor', n: 'U', label: 'M1', sub: 'コンベア' }] },
      { items: [{ k: 't', n: 'R1', tp: 'MC_L1', label: 'MC1 一次' }, { k: 'no', n: 'R1', label: 'MC1', sub: '主接点' }, { k: 'box', label: 'THR', sub: 'サーマル', w: 60 }, { k: 't', n: 'U2', tp: 'THR_T1', label: 'THR 二次' }, { k: 't', n: 'U2', tp: 'TB2_U2', label: 'TB2 U2' }, { k: 'motor', n: 'U2', label: 'M2', sub: 'ポンプ' }] },
      { phase: 2, items: [{ k: 't', n: 'R1', tp: 'CP1_P1', label: 'CP1 一次' }, { k: 'cb', n: 'R1', label: 'CP1', sub: '2P' }, { k: 'box', label: 'NF', sub: 'ノイズフィルタ', w: 60 }, { k: 't', n: 'L11', tp: 'CP1_1', label: 'L11・L21' }], endLabel: '→ ② 制御回路へ' },
      { phase: 1, items: [{ k: 't', n: 'PE', tp: 'PE', label: '接地端子 PE' }, { k: 'box', n: 'PE', label: '盤・機器のアース', w: 120 }], endLabel: '（D種接地）' },
    ],
  },
  {
    id: 'ctrl', title: '② 制御回路（AC200V）・インバータ',
    note: 'L11とL21の間に機器がぶら下がる形（展開接続図）。電気は左の母線から部品を通って右の母線へ流れます。',
    left: 'L11', right: 'L21',
    rungs: [
      { items: [{ k: 't', n: 'L11', tp: 'PS_L', label: 'L' }, { k: 'box', n: 'L11', label: 'PS', sub: '24V電源', w: 70 }, { k: 't', n: 'L21', tp: 'PS_N', label: 'N' }], end: 'L21', endLabel: '→ +V・−V は ③ へ' },
      { items: [{ k: 't', n: 'L11', tp: 'PLC_L', label: 'L' }, { k: 'box', n: 'L11', label: 'PLC電源ユニット', w: 120 }, { k: 't', n: 'L21', tp: 'PLC_N', label: 'N' }], end: 'L21' },
      { items: [{ k: 'no', n: 'L11', label: 'CR2', sub: '接点 13-14' }, { k: 't', n: 'THR95', tp: 'THR_95', label: '95' }, { k: 'nc', n: 'THR95', label: 'THR', sub: '95-96' }, { k: 't', n: 'THR96', tp: 'THR_96', label: '96' }, { k: 't', n: 'THR96', tp: 'MC_A1', label: 'A1' }, { k: 'coil', n: 'THR96', label: 'MC1', sub: 'ポンプ用' }, { k: 't', n: 'L21', tp: 'MC_A2', label: 'A2' }], end: 'L21' },
      { sep: 'インバータ制御端子（DC、インバータ内部電源）' },
      { noLeft: true, noRight: true, items: [{ k: 't', tp: 'INV_STF', label: 'STF' }, { k: 'no', n: 'STF', label: 'CR1', sub: '接点（Y20でON）' }, { k: 't', n: 'SD', tp: 'INV_SD', label: 'SD' }], endLabel: 'STF-SD が閉じると正転運転' },
      { noLeft: true, noRight: true, items: [{ k: 't', label: 'A' }, { k: 'no', label: 'INV', sub: '異常出力 A-C' }, { k: 't', label: 'C' }], endLabel: '→ 入力 X6（④）' },
    ],
  },
  {
    id: 'dc', title: '③ DC24V 電源の分岐',
    note: '24V電源の +V は CP2 → ヒューズF1 と分かれて、入力側・出力側に配られます。0V（N）はすべての負荷の戻り線です。',
    left: '+V（P）', right: null,
    rungs: [
      { items: [{ k: 't', n: 'P', tp: 'PS_P', label: '+V' }, { k: 't', n: 'P', tp: 'CP2_1', label: 'CP2 一次' }, { k: 'cb', n: 'P', label: 'CP2', sub: 'DC用' }, { k: 't', n: 'P2', tp: 'CP2_2', label: 'CP2 二次' }], end: 'P2', endLabel: '→ 入力COM・TB1-1・TB1-6' },
      { noLeft: true, items: [{ k: 't', tp: 'F1_1', label: 'F1 入（P2）' }, { k: 'fuse', n: 'P2', label: 'F1', sub: 'ヒューズ' }, { k: 't', n: 'COMO', tp: 'F1_2', label: 'F1 出' }], end: 'COMO', endLabel: '→ 出力ユニット COM' },
      { noLeft: true, items: [{ k: 't', tp: 'PS_M', label: '−V（0V）' }, { k: 't', n: 'N', tp: 'TB_2', label: 'TB1-2' }], end: 'N', endLabel: '→ TB1-7・TB1-11・CR1/CR2のA2・各ランプ' },
    ],
  },
  {
    id: 'in', title: '④ 入力回路（プラスコモン）',
    note: '入力ユニットのCOMは +24V（P2）。スイッチやセンサが閉じると、X端子が 0V につながって入力ON（LED点灯）。だから入力ONのとき「X端子〜0V」はほぼ0V、「COM〜X端子」は約24V。',
    left: '入力ユニット（COM＝P2 +24V）', right: '0V（N）',
    rungs: [
      { items: [{ k: 't', tp: 'IN_X0', label: 'X0' }, { k: 't', n: 'X0', tp: 'TB_3', label: 'TB1-3' }, { k: 'no', n: 'X0', label: 'PB1', sub: '運転' }], end: 'N' },
      { items: [{ k: 't', tp: 'IN_X1', label: 'X1' }, { k: 't', n: 'X1', tp: 'TB_4', label: 'TB1-4' }, { k: 'nc', n: 'X1', label: 'PB2', sub: '停止' }], end: 'N' },
      { items: [{ k: 't', tp: 'IN_X2', label: 'X2' }, { k: 't', n: 'X2', tp: 'TB_5', label: 'TB1-5' }, { k: 'nc', n: 'X2', label: 'EMG', sub: '非常停止' }], end: 'N' },
      { items: [{ k: 't', tp: 'IN_X3', label: 'X3' }, { k: 't', n: 'X3', tp: 'TB_8', label: 'TB1-8 黒' }, { k: 'sensor', n: 'X3', label: 'PH1', sub: '光電(NPN)　茶:TB1-6(+24V)' }, { k: 't', n: 'N', tp: 'TB_7', label: 'TB1-7 青' }], end: 'N' },
      { items: [{ k: 't', tp: 'IN_X4', label: 'X4' }, { k: 'sensor', n: 'X4', label: 'SW1', sub: '前進端' }], end: 'N' },
      { items: [{ k: 't', tp: 'IN_X5', label: 'X5' }, { k: 't', n: 'X5', tp: 'TB_9', label: 'TB1-9' }, { k: 'sensor', n: 'X5', label: 'SW2', sub: '後退端' }], end: 'N' },
      { items: [{ k: 't', tp: 'IN_X6', label: 'X6' }, { k: 'no', n: 'X6', label: 'INV', sub: '異常 A-C' }], end: 'N' },
      { items: [{ k: 't', tp: 'IN_X7', label: 'X7' }, { k: 'no', n: 'X7', label: 'THR', sub: '97-98' }], end: 'N' },
      { items: [{ k: 't', label: 'X8' }, { k: 'no', n: 'X8', label: 'SS', sub: '自動/手動' }], end: 'N' },
      { items: [{ k: 't', label: 'X9' }, { k: 'no', n: 'X9', label: 'PB3', sub: 'リセット' }], end: 'N' },
      { items: [{ k: 't', label: 'XA' }, { k: 'sensor', n: 'XA', label: 'PH2', sub: '投入センサ' }], end: 'N' },
    ],
  },
  {
    id: 'out', title: '⑤ 出力回路',
    note: '出力ユニットのCOMには +24V（ヒューズF1経由）。出力ONで Y端子から +24V が出て、負荷を通って 0V に戻ります。',
    left: '出力ユニット（COM＝F1経由 +24V）', right: '0V（N）',
    rungs: [
      { items: [{ k: 't', tp: 'OUT_Y20', label: 'Y20' }, { k: 't', n: 'Y20', tp: 'CR1_A1', label: 'A1' }, { k: 'coil', n: 'Y20', label: 'CR1', sub: '中継リレー' }, { k: 't', n: 'N', tp: 'CR1_A2', label: 'A2' }], end: 'N' },
      { items: [{ k: 't', tp: 'OUT_Y21', label: 'Y21' }, { k: 't', n: 'Y21', tp: 'TB_10', label: 'TB1-10' }, { k: 'coil', n: 'Y21', label: 'SOL1', sub: '電磁弁' }, { k: 't', n: 'N', tp: 'TB_11', label: 'TB1-11' }], end: 'N' },
      { items: [{ k: 't', tp: 'OUT_Y22', label: 'Y22' }, { k: 'lamp', n: 'Y22', label: 'PL1', sub: '運転灯' }], end: 'N' },
      { items: [{ k: 't', tp: 'OUT_Y23', label: 'Y23' }, { k: 'lamp', n: 'Y23', label: 'PL2', sub: '異常灯' }], end: 'N' },
      { items: [{ k: 't', tp: 'OUT_Y24', label: 'Y24' }, { k: 't', n: 'Y24', tp: 'CR2_A1', label: 'A1' }, { k: 'coil', n: 'Y24', label: 'CR2', sub: 'ポンプ用' }, { k: 't', n: 'N', tp: 'CR2_A2', label: 'A2' }], end: 'N' },
      { items: [{ k: 't', tp: 'OUT_Y25', label: 'Y25' }, { k: 'box', n: 'Y25', label: 'BZ', sub: 'ブザー', w: 50 }], end: 'N' },
    ],
  },
];

const HW = { t: 5, no: 9, nc: 9, cb: 10, coil: 16, lamp: 12, motor: 15, fuse: 14, sensor: 22 };
const W = 920, RH = 74, TOP = 30;

function renderSheet(sh, onNode) {
  const ns = 'http://www.w3.org/2000/svg';
  const el = (tag, a = {}, text) => { const e = document.createElementNS(ns, tag); for (const k in a) e.setAttribute(k, a[k]); if (text !== undefined) e.textContent = text; return e; };
  const H = TOP + sh.rungs.length * RH + 20;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, class: 'dwg-svg' });
  const LX = 70, RX = W - 70;
  const hasRight = sh.right !== null;
  // 母線
  svg.appendChild(el('line', { x1: LX, y1: TOP - 6, x2: LX, y2: H - 20, class: 'rail' }));
  svg.appendChild(el('text', { x: 6, y: TOP - 12, class: 'rail-lbl' }, sh.left));
  if (hasRight) {
    svg.appendChild(el('line', { x1: RX, y1: TOP - 6, x2: RX, y2: H - 20, class: 'rail' }));
    svg.appendChild(el('text', { x: W - 6, y: TOP - 12, class: 'rail-lbl', 'text-anchor': 'end' }, sh.right));
  }
  const wireLbl = (x1, x2, y, n, phase) => {
    if (x2 - x1 < 2) return;
    const g = el('g', n ? { class: 'wire', 'data-node': nodeKey(n) } : { class: 'wire' });
    g.appendChild(el('line', { x1, y1: y, x2, y2: y }));
    g.appendChild(el('line', { x1, y1: y, x2, y2: y, class: 'hit' }));
    if (phase > 1) for (let i = 0; i < phase; i++) { const mx = (x1 + x2) / 2 - (phase - 1) * 3 + i * 6; g.appendChild(el('line', { x1: mx - 3, y1: y + 5, x2: mx + 3, y2: y - 5, class: 'ph' })); }
    if (n && x2 - x1 > 26) g.appendChild(el('text', { x: (x1 + x2) / 2, y: y - 6, class: 'wno', 'text-anchor': 'middle' }, n));
    if (n) g.addEventListener('click', () => onNode(nodeKey(n)));
    svg.appendChild(g);
  };
  sh.rungs.forEach((rg, i) => {
    const y = TOP + i * RH + RH / 2;
    if (rg.sep) { svg.appendChild(el('text', { x: LX + 20, y: y + 4, class: 'sep' }, '── ' + rg.sep + ' ──')); return; }
    const phase = rg.phase || sh.phase || 1;
    const items = rg.items;
    const x0 = rg.noLeft ? LX + 40 : LX + 70, x1 = hasRight && !rg.noRight ? RX - 70 : RX - 280;
    const step = items.length > 1 ? (x1 - x0) / (items.length - 1) : 0;
    let px = rg.noLeft ? null : LX;
    items.forEach((it, j) => {
      const x = items.length > 1 ? x0 + j * step : (x0 + x1) / 2;
      const hw = it.k === 'box' ? (it.w || 80) / 2 : HW[it.k];
      if (px !== null) wireLbl(px, x - hw, y, it.n, phase);
      drawItem(svg, el, it, x, y, onNode);
      px = x + hw;
    });
    const endN = rg.end;
    if (hasRight && !rg.noRight) wireLbl(px, RX, y, endN, phase);
    else if (rg.endLabel || endN) {
      wireLbl(px, px + 40, y, endN, phase);
      if (rg.endLabel) svg.appendChild(el('text', { x: px + 46, y: y + 4, class: 'endlbl' }, rg.endLabel));
    }
    if (rg.endLabel && hasRight && !rg.noRight) svg.appendChild(el('text', { x: RX - 8, y: y + 22, class: 'endlbl small', 'text-anchor': 'end' }, rg.endLabel));
  });
  return svg;
}

function drawItem(svg, el, it, x, y, onNode) {
  const g = el('g', { class: 'part k-' + it.k });
  const lbl = (t, dy, cls = 'plbl') => t && g.appendChild(el('text', { x, y: y + dy, class: cls, 'text-anchor': 'middle' }, t));
  switch (it.k) {
    case 't': {
      const n = it.tp ? nodeKey(TP[it.tp].node) : null;
      const c = el('circle', { cx: x, cy: y, r: 5, class: 'term' + (it.tp ? ' tp' : '') });
      if (n) { c.setAttribute('data-node', n); c.addEventListener('click', () => onNode(n, it.tp)); }
      g.appendChild(c); lbl(it.label, -12, 'tlbl');
      if (it.tp) g.appendChild(el('title', {}, TP[it.tp].label + '（クリックで同じ線につながる端子を表示）'));
      break;
    }
    case 'no': case 'nc': case 'cb':
      g.appendChild(el('line', { x1: x - 9, y1: y, x2: x - 5, y2: y })); g.appendChild(el('line', { x1: x + 5, y1: y, x2: x + 9, y2: y }));
      g.appendChild(el('line', { x1: x - 5, y1: y - 9, x2: x - 5, y2: y + 9 })); g.appendChild(el('line', { x1: x + 5, y1: y - 9, x2: x + 5, y2: y + 9 }));
      if (it.k === 'nc') g.appendChild(el('line', { x1: x - 9, y1: y + 9, x2: x + 9, y2: y - 9 }));
      if (it.k === 'cb') { g.appendChild(el('path', { d: `M ${x - 5} ${y - 12} Q ${x} ${y - 18} ${x + 5} ${y - 12}`, fill: 'none' })); }
      lbl(it.label, -16); lbl(it.sub, 24, 'psub'); break;
    case 'coil':
      g.appendChild(el('circle', { cx: x, cy: y, r: 16, fill: '#fff' })); lbl(it.label, 4, 'pin'); lbl(it.sub, 31, 'psub'); break;
    case 'lamp':
      g.appendChild(el('circle', { cx: x, cy: y, r: 12, fill: '#fff' }));
      g.appendChild(el('line', { x1: x - 8, y1: y - 8, x2: x + 8, y2: y + 8 })); g.appendChild(el('line', { x1: x - 8, y1: y + 8, x2: x + 8, y2: y - 8 }));
      lbl(it.label, -16); lbl(it.sub, 27, 'psub'); break;
    case 'motor':
      g.appendChild(el('circle', { cx: x, cy: y, r: 15, fill: '#fff' })); lbl('M', 5, 'pin'); lbl(it.label + ' ' + (it.sub || ''), 30, 'psub'); break;
    case 'fuse':
      g.appendChild(el('rect', { x: x - 14, y: y - 6, width: 28, height: 12, fill: '#fff' })); g.appendChild(el('line', { x1: x - 14, y1: y, x2: x + 14, y2: y }));
      lbl(it.label, -12); lbl(it.sub, 22, 'psub'); break;
    case 'sensor':
      g.appendChild(el('rect', { x: x - 22, y: y - 11, width: 44, height: 22, rx: 4, fill: '#fff' })); lbl(it.label, 4, 'pin'); lbl(it.sub, 26, 'psub'); break;
    default: { // box
      const w = it.w || 80;
      g.appendChild(el('rect', { x: x - w / 2, y: y - 13, width: w, height: 26, fill: '#fff' })); lbl(it.label, 4, 'pin'); lbl(it.sub, 28, 'psub');
    }
  }
  svg.appendChild(g);
}

// 同電位（同じ線番）ごとの端子一覧
export function nodeGroups() {
  const g = {};
  for (const [id, v] of Object.entries(TP)) (g[nodeKey(v.node)] = g[nodeKey(v.node)] || []).push(id);
  return g;
}

export function openDrawings({ onProbe } = {}) {
  const groups = nodeGroups();
  const tabs = h('div', { class: 'dwg-tabs' });
  const view = h('div', { class: 'dwg-view' });
  const side = h('div', { class: 'dwg-side' }, h('div', { class: 'note' }, '線や端子（○）をクリックすると、同じ線番（同じ電位）でつながっている端子がここに出ます。テスターの赤・黒をそこへ当てられます。'));
  let curNode = null;
  const selectNode = (n, tp) => {
    curNode = n;
    view.querySelectorAll('[data-node]').forEach((e) => e.classList.toggle('hl', e.getAttribute('data-node') === n));
    const ids = groups[n] || [];
    side.innerHTML = '';
    side.append(...[
      h('div', { class: 'dwg-node' }, '線番 ', h('b', {}, n)),
      h('div', { class: 'note' }, descOf(n)),
      h('div', { class: 'dwg-sec' }, `つながっている端子（${ids.length}）`),
      ...ids.map((id) => h('div', { class: 'dwg-tp' + (id === tp ? ' cur' : '') }, h('span', {}, TP[id].label),
        onProbe ? h('span', {}, h('button', { class: 'btn tiny red', onclick: () => onProbe(id, 'red') }, '赤'), h('button', { class: 'btn tiny', onclick: () => onProbe(id, 'black') }, '黒')) : null)),
      ids.length ? null : h('div', { class: 'note' }, 'この線にはテスターを当てる端子がありません'),
      h('p', { class: 'note' }, '同じ線番の端子どうしは、配線が正常なら電圧差0V・抵抗ほぼ0Ω。差があればその間で断線・接触不良です。')].filter(Boolean));
  };
  const sheetsAll = [...SHEETS.map((s) => ({ id: s.id, title: s.title, render: () => {
    const wrap = h('div', {}, h('p', { class: 'note' }, s.note));
    wrap.appendChild(renderSheet(s, selectNode));
    return wrap;
  } })), { id: 'list', title: '⑥ 配線表（線番ごと）', render: () => renderList(groups, selectNode) }];
  const show = (id) => {
    tabs.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.id === id));
    view.innerHTML = '';
    view.appendChild(sheetsAll.find((s) => s.id === id).render());
    if (curNode) view.querySelectorAll('[data-node]').forEach((e) => e.classList.toggle('hl', e.getAttribute('data-node') === curNode));
  };
  for (const s of sheetsAll) { const b = h('button', { class: 'dwg-tab', onclick: () => show(s.id) }, s.title); b.dataset.id = s.id; tabs.appendChild(b); }
  show('main');
  win('📐 制御盤の図面（展開接続図・配線表）', h('div', { class: 'dwg' }, tabs, h('div', { class: 'dwg-body' }, view, side)), { width: 1180, cls: 'dwg-win' });
}

function renderList(groups, onNode) {
  const order = ['R0', 'S0', 'T0', 'R1', 'S1', 'T1', 'L11', 'L21', 'IR', 'IS', 'IT', 'U', 'V', 'W', 'U2', 'V2', 'W2', 'THR95', 'THR96', 'P', 'P2', 'COMO', 'N', 'X0', 'X1', 'X2', 'X3', 'X4', 'X5', 'X6', 'X7', 'Y20', 'Y21', 'Y22', 'Y23', 'Y24', 'Y25', 'STF', 'SD', 'PE'];
  const keys = [...order.filter((k) => groups[k]), ...Object.keys(groups).filter((k) => !order.includes(k))];
  return h('div', {},
    h('p', { class: 'note' }, '「線番」は同じ電位の線に付ける番号です。同じ線番の端子は、盤内でつながっています。線番をクリックすると図面上でも強調されます。'),
    h('table', { class: 'tbl dwg-list' }, h('tr', {}, h('th', {}, '線番'), h('th', {}, '内容'), h('th', {}, 'つながっている端子')),
      ...keys.map((k) => h('tr', { class: 'dwg-row', onclick: () => onNode(k) }, h('td', {}, h('b', {}, k)), h('td', {}, descOf(k)), h('td', {}, groups[k].map((id) => TP[id].label).join('、'))))));
}
