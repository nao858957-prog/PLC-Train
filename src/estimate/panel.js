// 第7章：制御盤（電気設計・部品・製作・試験・現地配線工事）の見積。PLCソフトとは別見積として扱う
import { h } from '../ui.js';

// 係数・単価はすべて学習用の仮の値。社内の発注実績で校正して使う
export const PANEL_COEF = {
  // 電気設計（人日）
  designBase: 2.0,        // 盤外形図・部品配置・共通回路（電源・非常停止）
  designPerIo: 0.03,      // I/O 1点：展開接続図・I/O表・端子割付
  designPerDrive: 0.5,    // 動力機器1台（インバータ・サーボアンプ・直入れモータ）：主回路・保護協調・選定
  designSafety: [0, 1.0, 3.0],
  stdFactor: [1.0, 1.4, 1.5], // 規格：国内のみ／CE（IEC 60204-1等）／UL・NFPA
  designRate: 60000,      // 電気設計の単価 円/人日
  // 部品（材料費、円）
  cpu: 150000,            // PLC CPU＋電源＋ベース
  ioUnit: 25000,          // I/Oユニット1台（16点）
  hmi: [0, 100000, 200000, 350000], // タッチパネル：なし／7型／10型／15型
  ps: 20000,              // 24V電源1台（I/O 64点ごとに1台の想定）
  perIoParts: 1500,       // I/O 1点あたり：端子・中継リレー・ヒューズ・電線
  dol: 20000,             // 直入れモータ1台：ブレーカ・電磁接触器・サーマル
  inverter: 80000,        // インバータ1台（0.75〜2.2kW程度）
  servo: 250000,          // サーボ1軸（アンプ＋モータ。機械側支給なら0にする）
  safetyParts: [0, 50000, 300000], // 安全：なし／安全リレー＋ドアSW／安全PLC・ライトカーテン
  box: [80000, 150000, 350000],    // 盤の箱：小（W600）／中（W800）／大（W1000以上・2面）
  misc: 0.10,             // 雑材（ダクト・銘板・結束材など）：部品合計の10%
  priceIdx: 1.0,          // 部品価格の改定係数（メーカー値上げ時に1.1〜1.3などへ。必ずメーカー発表・代理店で確認）
  stdParts: [1.0, 1.15, 1.25], // 規格対応部品の割増：国内／CE／UL（UL認定品・SCCR対策）
  stdFixed: [0, 500000, 800000], // 規格対応の固定費：CE（リスクアセスメント・技術文書・EN 60204-1試験）／UL508A（認定工場・SCCR計算・検査）
  // 製作（人時）
  perPart: 0.3,           // 部品1点の取付（レール・ダクト・固定）
  sheetBase: 6, sheetPerPart: 0.1, // 板金加工：中板の穴あけ・タップ、扉の角穴（タッチパネル・スイッチ）
  perWire: 0.15,          // 配線1本（線番・両端圧着・結束・ダクト収納。約9分）
  perDriveWire: 1.0,      // 動力機器1台の太線（主回路）の追加
  markPerWire: 0.03,      // 線番・銘板・ラベルの作成
  testBase: 8, testPerIo: 0.05, // 出荷試験：導通・絶縁抵抗・耐電圧・通電・I/Oチェック・試験成績書
  makeRate: 5000,         // 盤製作（工場内）の単価 円/人時（4万円/人工）
  regionF: [0.9, 1.0, 1.2], // 地域：地方／全国平均／首都圏（国交省の電工労務単価の地域差が根拠）
  // 現地配線工事（人時）
  fieldBase: 8,           // 電源引込み・盤据付
  perField: 1.5,          // 現場機器1台（センサ・電磁弁・モータ）のケーブル敷設・接続
  fieldRate: 6000,        // 現場の電気工事 円/人時（国交省 電工の労務単価＋必要経費より高め。会社の経費込み）
  docDays: 1.0,           // 完成図・試験成績書（人日）
  mgmtRatio: 0.10,
};

export const PANEL_DEFAULT = { io: 64, dol: 2, inv: 1, servo: 0, hmi: 2, safety: 1, std: 0, reuse: 0, field: 30, fieldWork: 1, region: 1 };

export function panelSize(s) {
  const load = s.io / 16 + (s.dol + s.inv) * 1.5 + s.servo * 2.5;
  return load <= 8 ? 0 : load <= 18 ? 1 : 2;
}

export function calcPanel(s, k = PANEL_COEF) {
  const drives = s.dol + s.inv + s.servo;
  const reuseF = 1 - (s.reuse / 100) * 0.6;
  // 設計
  const designDays = (k.designBase + k.designPerIo * s.io + k.designPerDrive * drives + (k.designSafety[s.safety] || 0)) * (k.stdFactor[s.std] || 1) * reuseF + k.docDays;
  const design = designDays * k.designRate;
  // 部品
  const ioUnits = Math.ceil(s.io / 16);
  const size = panelSize(s);
  const parts = [
    ['PLC（CPU・電源・ベース）', k.cpu],
    [`I/Oユニット ${ioUnits}台`, ioUnits * k.ioUnit],
    ['タッチパネル', k.hmi[s.hmi] || 0],
    ['24V電源', Math.max(1, Math.ceil(s.io / 64)) * k.ps],
    ['端子・中継リレー・ヒューズ・電線', s.io * k.perIoParts],
    ['直入れモータ回路（ブレーカ・MC・サーマル）', s.dol * k.dol],
    ['インバータ', s.inv * k.inverter],
    ['サーボアンプ・モータ', s.servo * k.servo],
    ['安全機器', k.safetyParts[s.safety] || 0],
    [`盤の箱（${['小 W600', '中 W800', '大 W1000以上'][size]}）`, k.box[size]],
  ].filter(([, v]) => v > 0);
  const partsSub = parts.reduce((a, [, v]) => a + v, 0);
  parts.push(['雑材（ダクト・銘板・結束材など）', partsSub * k.misc]);
  const pf = k.priceIdx * (k.stdParts[s.std] || 1);
  if (pf !== 1) parts.push([`価格改定・規格対応部品の割増（×${pf.toFixed(2)}）`, partsSub * (1 + k.misc) * (pf - 1)]);
  const partsTotal = partsSub * (1 + k.misc) * pf;
  const rf = k.regionF[s.region] || 1;
  // 製作
  const nParts = Math.ceil(s.io / 8) + drives * 3 + 12;
  const nWires = Math.round(s.io * 1.5 + drives * 10 + 30);
  const assyH = nParts * k.perPart, sheetH = k.sheetBase + nParts * k.sheetPerPart;
  const wireH = nWires * k.perWire + drives * k.perDriveWire, markH = nWires * k.markPerWire;
  const testH = k.testBase + k.testPerIo * s.io;
  const makeH = (assyH + sheetH + wireH + markH + testH) * (k.stdFactor[s.std] > 1 ? 1.15 : 1);
  const make = makeH * k.makeRate * rf;
  const makeDetail = [['部品取付', assyH], ['板金加工（穴あけ・扉加工）', sheetH], ['配線', wireH], ['線番・銘板', markH], ['出荷試験・試験成績書', testH]];
  const stdFixed = k.stdFixed[s.std] || 0;
  // 現地配線工事
  const fieldH = s.fieldWork ? k.fieldBase + s.field * k.perField : 0;
  const field = fieldH * k.fieldRate * rf;
  const sub = design + partsTotal + make + field + stdFixed;
  const mgmt = sub * k.mgmtRatio;
  return {
    rows: [
      ['電気設計（図面・部品表・I/O表・完成図）', design, `${designDays.toFixed(1)}人日`],
      ['部品・材料費', partsTotal, ''],
      ['盤製作（組立・配線・試験）', make, `${makeH.toFixed(0)}人時（部品${nParts}点・配線約${nWires}本）`],
      ['規格対応（認証・試験・英文書類）', stdFixed, ['', 'CE', 'UL508A'][s.std]],
      ['現地配線工事（盤外）', field, s.fieldWork ? `${fieldH.toFixed(0)}人時` : '範囲外'],
      ['管理費', mgmt, ''],
    ].filter(([, v]) => v > 0),
    parts, makeDetail, total: sub + mgmt, designDays, makeH, fieldH, nParts, nWires, size,
    // 見積書用の明細（数量×単価）
    q: {
      designDays: designDays - k.docDays, docDays: k.docDays, designRate: k.designRate,
      partsTotal, buildH: (assyH + sheetH + wireH + markH) * (k.stdFactor[s.std] > 1 ? 1.15 : 1), testH: testH * (k.stdFactor[s.std] > 1 ? 1.15 : 1), makeRate: k.makeRate * rf,
      stdFixed, fieldH, fieldRate: k.fieldRate * rf, mgmt,
    },
  };
}

export const PANEL_HELP = {
  io: 'PLCの入力＋出力の点数。ソフト見積と同じ値を使います。',
  dol: 'インバータを使わず、電磁接触器で直接ON/OFFするモータ（ポンプ・ファンなど）の台数。',
  inv: 'インバータで速度を変えるモータ（コンベアなど）の台数。',
  servo: 'サーボ軸の数。アンプ・モータは高価なので、機械側（メカメーカー）の支給か盤メーカー手配かを必ず確認します。',
  hmi: '扉に付けるタッチパネルの大きさ。',
  safety: '安全回路の種類。安全PLCやライトカーテンは部品も設計も高くなります。',
  std: '輸出先の規格。CE（欧州）やUL（北米）は、使える部品・電線・図面の書き方・試験が増えるため、設計と製作が割増しになります。',
  reuse: '似た盤の図面を流用できる割合。設計工数だけが減ります（部品・製作は減りません）。',
  field: '盤の外で配線する機器の数：センサ・電磁弁・モータ・操作ボックス・表示灯など。',
  region: '工場（盤メーカー・工事会社）の地域。電気工事の人件費は地域差が大きく、東京は全国平均の約1.2倍、地方は0.85〜0.95倍程度です（国交省の電工の労務単価）。盤製作と現地配線工事の単価に掛けます。',
  fieldWork: '盤の外の配線工事（ケーブル敷設・接続）をこの見積に含めるか。装置メーカー・電気工事会社・自社のどこが行うかで変わります。',
};

const yen = (v) => Math.round(v / 10000).toLocaleString() + ' 万円';

export function panelForm(b, init = PANEL_DEFAULT, k = { ...PANEL_COEF }) {
  const s = { ...PANEL_DEFAULT, ...init };
  const out = h('div', { class: 'est-out' });
  const lab = (key, label) => h('label', { class: 'has-tip', 'data-tip': PANEL_HELP[key], tabIndex: 0 }, label, h('span', { class: 'tip-i' }, 'ⓘ'));
  const field = (key, label, unit, max = 2000) => {
    const inp = h('input', { type: 'number', value: s[key], min: 0, max, class: 'num-in' });
    inp.oninput = () => { s[key] = Math.max(0, +inp.value || 0); render(); };
    return h('div', { class: 'est-field' }, lab(key, label), inp, h('span', { class: 'est-unit' }, unit));
  };
  const sel = (key, label, opts) => {
    const e = h('select', {}, ...opts.map((o, i) => h('option', { value: i }, o)));
    e.value = s[key]; e.onchange = () => { s[key] = +e.value; render(); };
    return h('div', { class: 'est-field' }, lab(key, label), e);
  };
  const rateIn = (key, label, unit, step) => {
    const inp = h('input', { type: 'number', value: k[key], step, class: 'num-in' });
    inp.oninput = () => { k[key] = +inp.value || 0; render(); };
    return h('div', { class: 'est-field' }, h('label', {}, label), inp, h('span', { class: 'est-unit' }, unit));
  };
  const form = h('div', { class: 'est-form' },
    h('h3', {}, '盤の仕様'),
    field('io', 'I/O点数', '点', 4096),
    field('dol', '直入れモータ', '台'),
    field('inv', 'インバータ', '台'),
    field('servo', 'サーボ軸', '軸'),
    sel('hmi', 'タッチパネル', ['なし', '7型', '10型', '15型']),
    sel('safety', '安全回路', ['なし（非常停止のみ）', '安全リレー・ドアSW', '安全PLC・ライトカーテン']),
    sel('std', '対応規格', ['国内のみ', 'CE（欧州）', 'UL（北米）']),
    field('reuse', '図面の流用率', '%', 100),
    sel('region', '地域', ['地方（×0.9）', '全国平均', '首都圏（×1.2）']),
    h('h3', {}, '盤外の配線工事'),
    sel('fieldWork', 'この見積に含める', ['含めない（別途）', '含める']),
    field('field', '現場の配線機器数', '台'),
    h('h3', {}, '単価'),
    rateIn('designRate', '電気設計', '円/人日', 5000),
    rateIn('makeRate', '盤製作', '円/人時', 500),
    rateIn('fieldRate', '現地配線工事', '円/人時', 500),
    rateIn('priceIdx', '部品価格の改定係数', '倍', 0.05),
    rateIn('servo', 'サーボ1軸の部品', '円', 10000));
  const render = () => {
    const r = calcPanel(s, k);
    const max = Math.max(...r.rows.map((x) => x[1]));
    out.innerHTML = '';
    out.append(
      h('h3', {}, '制御盤の見積 目安'),
      h('table', { class: 'tbl est-tbl' }, h('tr', {}, h('th', {}, '項目'), h('th', {}, '金額'), h('th', {}, '工数'), h('th', {}, '')),
        ...r.rows.map(([n, v, w]) => h('tr', {}, h('td', {}, n), h('td', { class: 'num' }, yen(v)), h('td', { class: 'note' }, w), h('td', {}, h('div', { class: 'bar', style: { width: (v / max * 140) + 'px' } })))),
        h('tr', { class: 'sum' }, h('td', {}, '合計'), h('td', { class: 'num' }, yen(r.total)), h('td', {}, ''), h('td', {}, ''))),
      h('div', { class: 'est-big' }, '制御盤 目安：', h('b', {}, yen(r.total))),
      h('div', { class: 'est-range' }, `幅を持たせると：${yen(r.total * 0.8)} 〜 ${yen(r.total * 1.3)}（±の要因：部品メーカーの指定、盤の大きさ・塗装、短納期、輸送）`),
      h('details', { class: 'coef' }, h('summary', {}, '部品・材料費の内訳'),
        h('table', { class: 'tbl' }, ...r.parts.map(([n, v]) => h('tr', {}, h('td', {}, n), h('td', { class: 'num' }, yen(v)))))),
      h('details', { class: 'coef' }, h('summary', {}, '盤製作の工数の内訳'),
        h('table', { class: 'tbl' }, ...r.makeDetail.map(([n, v]) => h('tr', {}, h('td', {}, n), h('td', { class: 'num' }, v.toFixed(1) + ' 人時'))))),
      h('p', { class: 'note' }, 'PLCソフトの見積とは別です。ソフトと盤を同じメーカーに出す場合も、見積書では分けてもらうと比較しやすくなります。'));
  };
  render();
  b.appendChild(h('div', { class: 'est-grid' }, form, out));
  return { s, k, render };
}

export const PANEL_DOC = `<h2>7-5 制御盤の見積（設計・部品・製作）</h2>
<p>制御盤の費用は、PLCソフトとは<b>中身がまったく違う</b>ので、別見積として考えます。ソフトはほぼ人件費ですが、制御盤は<b>部品代が大きな割合</b>を占めます。</p>
<table class="tbl">
<tr><th>項目</th><th>中身</th><th>何で決まる？</th></tr>
<tr><td><b>電気設計</b></td><td>展開接続図・盤外形図・部品配置図・部品表・I/O表・完成図</td><td>I/O点数、動力機器の数、安全回路、規格（CE/UL）</td></tr>
<tr><td><b>部品・材料費</b></td><td>PLC・タッチパネル・電源・ブレーカ・電磁接触器・インバータ・サーボ・端子・電線・盤の箱</td><td>I/O点数と動力機器。<b>サーボとタッチパネルが高い</b></td></tr>
<tr><td><b>盤製作</b></td><td>部品の取付・配線・線番・試験（導通・絶縁抵抗・耐電圧・I/Oチェック）</td><td><b>配線本数</b>（1本あたり約9分）と部品点数</td></tr>
<tr><td><b>現地配線工事</b></td><td>盤の外：センサ・電磁弁・モータまでのケーブル敷設と接続</td><td>現場機器の数と距離。<b>誰がやるかが抜けやすい</b></td></tr></table>
<h3>制御盤の見積で確認すること</h3>
<ol>
<li><b>部品メーカーの指定</b>（社内標準のPLC・ブレーカのメーカー）。指定が無いと安い部品で見積もられ、保全部品が増える</li>
<li><b>盤内の余裕スペース</b>（将来の追加用に20%程度）と<b>予備I/O</b>（10〜20%）</li>
<li><b>サーボ・インバータ・タッチパネルの手配</b>はどちらか（機械メーカー支給か盤メーカー手配か）</li>
<li><b>盤外の配線工事</b>は誰の範囲か（装置メーカー・電気工事会社・自社）</li>
<li><b>図面の納品形式</b>（紙だけかCADデータか）、<b>試験成績書</b>の有無</li>
<li>盤の塗装色・銘板・輸送・据付</li></ol>
<h3>海外規格（CE・UL）は「掛け率」だけでは足りない</h3>
<p>CE（欧州）・UL（北米）向けは、設計・製作の割増に加えて、<b>使える部品の制約による部品代の割増</b>と、<b>リスクアセスメント・試験・英文の技術文書・認証</b>という固定費がかかります。欧州では2027年1月から機械規則（EU）2023/1230が適用されます。</p>
<p class="note">⚠ 部品単価・工数はすべて学習用の仮の値です。部品価格はメーカーの価格改定や市況で大きく変わるので、「部品価格の改定係数」で調整し、改定率は必ずメーカーの発表・代理店で確認してください。社内の発注実績で校正して使います。</p>`;
