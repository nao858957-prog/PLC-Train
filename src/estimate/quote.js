// 見積書形式の表示：ハード（制御盤）・ソフト（PLC）・ロボットの設計費・製作費・デバッグ費などを、メーカーの見積書でよく使う項目で金額にする
import { h, toast } from '../ui.js';
import { calcPanel, PANEL_DEFAULT, PANEL_COEF } from './panel.js';

const CATS = ['設計費', '製作費', 'デバッグ・試験費', '現地作業費', '書類作成費', '出張旅費・滞在費', '諸経費'];
const KINDS = ['ハード', 'ソフト', 'ロボット'];

// 製作の項目を、見積書の品名にまとめる
const SOFT_GROUP = {
  'HMI（タッチパネル）作画': 'タッチパネル画面作成',
  '計測器の通信・制御': '計測器通信・検査プログラム作成', '検査項目（条件・判定・表示）': '計測器通信・検査プログラム作成',
  '測定点の切替（リレーマトリクス）': '計測器通信・検査プログラム作成', '日常点検・校正モード': '計測器通信・検査プログラム作成', '高電圧の安全回路': '計測器通信・検査プログラム作成',
  '画像検査（カメラ・ツール作成）': '画像処理プログラム作成・品種登録', '品種別の画像マスター登録・閾値調整': '画像処理プログラム作成・品種登録',
  '画像の事前撮像テスト（PoC）': '画像の事前撮像テスト',
  'PC検査ソフト': 'PC検査ソフト作成・データ記録', 'データ記録・トレーサビリティ': 'PC検査ソフト作成・データ記録',
};
const PLC_PROG = 'PLCプログラム作成（自動・手動・異常処理・安全・品種切替）';

const r1000 = (v) => Math.round(v / 1000) * 1000;
const fmt = (v) => r1000(v).toLocaleString();

// lines: { cat, kind, name, qty, unit, price, amount }
export function buildQuote(s, r, k, panel) {
  const L = [];
  const add = (cat, kind, name, qty, unit, price) => { if (qty > 0.001 && price > 0) L.push({ cat, kind, name, qty, unit, price, amount: r1000(qty * price) }); };
  const lump = (cat, kind, name, amount) => { if (amount > 0) L.push({ cat, kind, name, qty: 1, unit: '式', price: r1000(amount), amount: r1000(amount) }); };
  const d = r.detail, rate = r.rate, f = d.riskF;
  // ---- ハード（制御盤） ----
  let hwMgmt = 0;
  if (panel) {
    const q = panel.q;
    add('設計費', 'ハード', '電気設計（回路図・盤図・部品表・I/O表）', q.designDays, '人日', q.designRate);
    lump('製作費', 'ハード', '制御盤 部品・材料費（内訳別紙）', q.partsTotal);
    add('製作費', 'ハード', '制御盤 組立・配線（板金加工・線番含む）', q.buildH, '人時', q.makeRate);
    add('デバッグ・試験費', 'ハード', '社内試験（導通・絶縁抵抗・耐電圧・I/Oチェック）', q.testH, '人時', q.makeRate);
    add('現地作業費', 'ハード', '盤外配線工事（ケーブル敷設・接続）', q.fieldH, '人時', q.fieldRate);
    add('書類作成費', 'ハード', '完成図書（電気図面・試験成績書）', q.docDays, '人日', q.designRate);
    lump('設計費', 'ハード', '規格対応（リスクアセスメント・認証・英文書類）', q.stdFixed);
    hwMgmt = q.mgmt;
  }
  // ---- ソフト（PLC） ----
  add('設計費', 'ソフト', 'ソフト設計（仕様打合せ・タイムチャート・インタロック）', d.design * f, '人日', rate);
  const groups = {};
  for (const [key, v] of Object.entries(d.make)) {
    if (!(v > 0)) continue;
    const g = SOFT_GROUP[key] || PLC_PROG;
    groups[g] = (groups[g] || 0) + v * f;
  }
  for (const [g, v] of Object.entries(groups)) add('製作費', 'ソフト', g, v, '人日', rate);
  add('製作費', 'ソフト', '既設プログラム調査・解析', d.analysis, '人日', rate);
  add('デバッグ・試験費', 'ソフト', '社内デバッグ（シミュレーション・単体確認）', d.debug * f, '人日', rate);
  add('現地作業費', 'ソフト', `現地立上げ・試運転調整（${s.siteDays}日×${s.sitePeople}名）`, d.site, '人日', rate);
  add('現地作業費', 'ソフト', '休日・夜間作業割増', d.holidayExtra, '人日', rate);
  add('現地作業費', 'ソフト', '条件出し・相関確認（サンプル評価）', d.tune, '人日', rate);
  add('書類作成費', 'ソフト', '取扱説明書・I/O表・プログラムコメント整備', d.docs, '人日', rate);
  // ---- ロボット ----
  let robMgmt = 0;
  if (r.robot) {
    const rr = Object.fromEntries(r.robot.rows);
    const rrate = k.robotRate;
    add('設計費', 'ロボット', 'ロボット基本設定・安全リスクアセスメント', (rr['ロボット基本設定（座標系・ツール・干渉・安全）'] || 0) + (rr['安全リスクアセスメント'] || 0), '人日', rrate);
    add('製作費', 'ロボット', 'ロボットプログラム作成・ティーチング', (rr['ロボットプログラム（作業パターン）'] || 0) + (rr['ティーチング（教示点）'] || 0) + (rr['ビジョン位置補正'] || 0), '人日', rrate);
    add('デバッグ・試験費', 'ロボット', 'ロボット動作確認（シミュレーション）', rr['机上確認（シミュレーション）'] || 0, '人日', rrate);
    add('現地作業費', 'ロボット', '現地ティーチング・調整', rr['現地ティーチング・調整'] || 0, '人日', rrate);
    robMgmt = (rr['管理費'] || 0) * rrate;
  }
  // ---- 旅費・諸経費 ----
  lump('出張旅費・滞在費', '', `交通費・宿泊費・日当（出張${s.trips}回）`, r.expense + (r.robot ? r.robot.expense : 0));
  lump('諸経費', '', '諸経費（工程管理・打合せ・購買）', d.mgmt * rate + hwMgmt + robMgmt);
  L.sort((a, b) => CATS.indexOf(a.cat) - CATS.indexOf(b.cat));
  const subtotal = L.reduce((a, x) => a + x.amount, 0);
  // 区分×費目のまとめ
  const matrix = CATS.map((c) => [c, ...KINDS.map((kd) => L.filter((x) => x.cat === c && x.kind === kd).reduce((a, x) => a + x.amount, 0)), L.filter((x) => x.cat === c).reduce((a, x) => a + x.amount, 0)]);
  return { lines: L, subtotal, tax: Math.floor(subtotal * 0.1), matrix };
}

function conditions(s, ps, panelOn) {
  const c = [];
  c.push(`現地立上げ：${s.siteDays}日×${s.sitePeople}名、出張${s.trips}回${['', '（休日作業）', '（夜間作業）', '（休日夜間作業）'][s.holiday] || ''}。超過した場合は別途`);
  if (panelOn) {
    c.push(`制御盤：I/O ${ps.io}点、${['タッチパネルなし', '7型', '10型', '15型'][ps.hmi]}${ps.hmi ? 'タッチパネル' : ''}、${['国内', 'CE', 'UL'][ps.std]}仕様`);
    c.push(ps.fieldWork ? `盤外配線：現場機器${ps.field}台分を含む（電源の一次側引込みは含まない）` : '盤外配線工事：含まない（別途）');
    if (ps.servo) c.push('サーボアンプ・モータ：当社手配として部品費に含む（機械側支給の場合は減額）');
  } else {
    c.push('制御盤（設計・部品・製作）：含まない（別途）');
  }
  c.push('機械の調整・修正、ワーク・サンプルの準備は含まない');
  c.push('仕様変更（工程・画面・I/Oの追加）は別途お見積り');
  if (s.type === 'insp' && s.cams) c.push('画像検査：量産開始後の閾値調整期間・追加品種の単価を明記すること');
  c.push('納品物：PLCプログラム（プロテクトなし・コメント付き）、HMI画面データ、電気図面（CADデータ）');
  return c;
}

export function quoteSection(box, getS, getR, k) {
  const ps = { ...PANEL_DEFAULT, hmi: 2 };
  let panelOn = true;
  const num = (key, label, unit) => {
    const inp = h('input', { type: 'number', value: ps[key], min: 0, class: 'num-in' });
    inp.oninput = () => { ps[key] = Math.max(0, +inp.value || 0); update(); };
    return h('span', { class: 'q-in' }, label, inp, unit);
  };
  const sel = (key, label, opts) => {
    const e = h('select', {}, ...opts.map((o, i) => h('option', { value: i }, o)));
    e.value = ps[key]; e.onchange = () => { ps[key] = +e.value; update(); };
    return h('span', { class: 'q-in' }, label, e);
  };
  const onChk = h('input', { type: 'checkbox', checked: true });
  onChk.onchange = () => { panelOn = onChk.checked; panelRow.classList.toggle('hidden', !panelOn); update(); };
  const panelRow = h('div', { class: 'q-panel' },
    num('dol', '直入れモータ', '台'), num('inv', 'インバータ', '台'),
    sel('hmi', 'タッチパネル', ['なし', '7型', '10型', '15型']),
    sel('std', '規格', ['国内', 'CE', 'UL']),
    sel('fieldWork', '盤外配線', ['含めない', '含める']), num('field', '現場の配線機器', '台'),
    h('span', { class: 'note' }, '※I/O点数・サーボ軸・安全回路は上の仕様を使います。詳しくは 7-5 で計算できます'));
  const body = h('div', {});
  let last = null;
  box.append(
    h('h3', {}, '📄 見積書の形にする（ハード・ソフトの設計費・製作費・デバッグ費）'),
    h('p', { class: 'note' }, '上の工数を、メーカーの見積書でよく使う項目に並べ替えて金額にします。メーカーの見積書と項目ごとに並べて比べてください。'),
    h('div', { class: 'q-opts' }, h('label', {}, onChk, ' 制御盤（ハード）も含める')), panelRow, body);
  const copy = () => {
    if (!last) return;
    const rows = [['区分', '費目', '品名', '数量', '単位', '単価', '金額'], ...last.lines.map((x) => [x.kind, x.cat, x.name, +x.qty.toFixed(1), x.unit, x.price, x.amount]), ['', '', '小計', '', '', '', last.subtotal], ['', '', '消費税（10%）', '', '', '', last.tax], ['', '', '合計', '', '', '', last.subtotal + last.tax]];
    const tsv = rows.map((r) => r.join('\t')).join('\n');
    (navigator.clipboard ? navigator.clipboard.writeText(tsv) : Promise.reject()).then(() => toast('見積書をコピーしました。Excelに貼り付けできます', 'ok'), () => toast('コピーできませんでした', 'warn'));
  };
  function update() {
    const s = getS(), r = getR();
    const p = { ...ps, io: s.io, servo: s.axis, safety: s.safety };
    const panel = panelOn ? calcPanel(p, PANEL_COEF) : null;
    const q = buildQuote(s, r, k, panel);
    last = q;
    body.innerHTML = '';
    let cat = '';
    const rows = [];
    for (const x of q.lines) {
      if (x.cat !== cat) {
        cat = x.cat;
        const catSum = q.lines.filter((y) => y.cat === cat).reduce((a, y) => a + y.amount, 0);
        rows.push(h('tr', { class: 'q-cat' }, h('td', { colspan: 5 }, `■ ${cat}`), h('td', { class: 'num' }, fmt(catSum))));
      }
      rows.push(h('tr', {}, h('td', {}, x.kind ? h('span', { class: 'q-kind k' + KINDS.indexOf(x.kind) }, x.kind) : ''), h('td', {}, x.name),
        h('td', { class: 'num' }, x.unit === '式' ? '1' : x.qty.toFixed(1)), h('td', {}, x.unit), h('td', { class: 'num' }, fmt(x.price)), h('td', { class: 'num' }, fmt(x.amount))));
    }
    const m = q.matrix.filter((row) => row[4] > 0);
    const kindTot = KINDS.map((_, i) => q.matrix.reduce((a, row) => a + row[i + 1], 0));
    body.append(
      h('div', { class: 'quote' },
        h('div', { class: 'q-head' }, h('div', { class: 'q-title' }, '御見積書（目安）'), h('div', { class: 'note' }, '学習用の目安です。係数・単価は「計算の前提」を参照')),
        h('div', { class: 'q-total' }, '御見積金額（税込）', h('b', {}, `¥${(q.subtotal + q.tax).toLocaleString()}`), h('span', { class: 'note' }, `（税抜 ¥${q.subtotal.toLocaleString()}）`)),
        h('table', { class: 'tbl q-tbl' },
          h('tr', {}, h('th', {}, '区分'), h('th', {}, '品名'), h('th', {}, '数量'), h('th', {}, '単位'), h('th', {}, '単価（円）'), h('th', {}, '金額（円）')),
          ...rows,
          h('tr', { class: 'sum' }, h('td', { colspan: 5 }, '小計'), h('td', { class: 'num' }, q.subtotal.toLocaleString())),
          h('tr', {}, h('td', { colspan: 5 }, '消費税（10%）'), h('td', { class: 'num' }, q.tax.toLocaleString())),
          h('tr', { class: 'sum' }, h('td', { colspan: 5 }, '合計'), h('td', { class: 'num' }, (q.subtotal + q.tax).toLocaleString()))),
        h('h4', {}, '費目×区分のまとめ（税抜・円）'),
        h('table', { class: 'tbl q-tbl q-mx' },
          h('tr', {}, h('th', {}, '費目'), ...KINDS.map((kd) => h('th', {}, kd)), h('th', {}, '計')),
          ...m.map((row) => h('tr', {}, h('td', {}, row[0]), ...row.slice(1).map((v) => h('td', { class: 'num' }, v ? fmt(v) : '—')))),
          h('tr', { class: 'sum' }, h('td', {}, '計'), ...kindTot.map((v) => h('td', { class: 'num' }, v ? fmt(v) : '—')), h('td', { class: 'num' }, q.subtotal.toLocaleString()))),
        h('p', { class: 'note' }, '諸経費は区分に分けず、まとめて計上しています。'),
        h('h4', {}, '見積条件（メーカーの見積書に書かれているか確認する項目）'),
        h('ul', { class: 'q-cond' }, ...conditions(s, p, panelOn).map((t) => h('li', {}, t))),
        panel ? h('details', { class: 'coef' }, h('summary', {}, '別紙：制御盤 部品・材料費の内訳'),
          h('table', { class: 'tbl' }, ...panel.parts.map(([n, v]) => h('tr', {}, h('td', {}, n), h('td', { class: 'num' }, fmt(v)))))) : null),
      h('div', { class: 'btn-row left' },
        h('button', { class: 'btn small', onclick: copy }, '📋 表をコピー（Excelに貼り付け）'),
        h('button', { class: 'btn small', onclick: () => { document.body.classList.add('print-quote'); window.print(); document.body.classList.remove('print-quote'); } }, '🖨 印刷')));
  }
  return update;
}
