// 第7章：PLCソフトの見積もり（規模の見方・内訳・計算ツール・妥当性チェック演習）
import { h, progress, toast } from '../ui.js';
import { buildQuiz } from '../lessons/lessonPanel.js';

// 係数は「目安」。社内実績で校正して使うことを前提とする
export const DEFAULT_COEF = {
  rate: 60000,       // 技術者単価 円/人日
  expense: 15000,    // 現地経費 円/人日（旅費・宿泊）
  designBase: 1.0, designPerIo: 0.02,
  ioPer: 0.25 / 32,  // I/O割付・I/O表
  perStep: 0.4,      // 自動工程1つあたり
  perAct: 0.15,      // 手動・原点復帰（アクチュエータ1つあたり）
  perAlarm: 0.05,
  perAxis: 1.5,
  perHmi: 0.4,
  perComm: 1.5,
  safety: [0, 1.0, 3.0],
  debugRatio: 0.25,
  docBase: 1.0, docPerHmi: 0.1,
  mgmtRatio: 0.10,
  stepsPerDay: 400,
};

export const CASES = [
  {
    id: 'A', title: 'ケースA：小規模の搬送装置（新規）',
    spec: { io: 48, steps: 8, act: 6, alarm: 20, axis: 0, hmi: 5, comm: 0, safety: 0, reuse: 0, analysis: 0, siteDays: 3, sitePeople: 1 },
    quote: [['ソフト設計・製作 一式', 1200000], ['現地立上げ（3日×1名）', 300000], ['旅費', 45000]],
    answer: 2,
    exp: '目安計算では約17人日（約105万円＋経費）。見積は約1.4倍。「一式」で内訳がないので、<b>工数の内訳（設計・製作・デバッグ・HMI）と前提条件</b>を確認しましょう。メーカー標準ユニットの流用があるなら、むしろ安くなるはずです。ただし短納期・特殊仕様などの理由があれば妥当なこともあります。',
  },
  {
    id: 'B', title: 'ケースB：中規模の組立機（サーボ4軸・ロボット・MES通信）',
    spec: { io: 256, steps: 40, act: 30, alarm: 120, axis: 4, hmi: 25, comm: 2, safety: 2, reuse: 0, analysis: 0, siteDays: 10, sitePeople: 2 },
    quote: [['ソフト設計・製作 一式', 3000000], ['現地立上げ（10日×2名）', 800000]],
    answer: 0,
    exp: '目安計算では約100人日（600万円＋経費）。見積は約6割。安いのは一見うれしいですが、<b>範囲の抜け（HMI作画・MES通信・安全回路が含まれていない？）</b>や、立上げ日数が足りずに<b>後から追加請求・品質不足</b>になる危険があります。見積範囲と「含まれないもの」を必ず確認。',
  },
  {
    id: 'C', title: 'ケースC：既設設備の改造（センサ2点追加・工程1つ追加）',
    spec: { io: 4, steps: 1, act: 0, alarm: 2, axis: 0, hmi: 1, comm: 0, safety: 0, reuse: 0, analysis: 3, siteDays: 2, sitePeople: 2 },
    quote: [['既設プログラム調査', 200000], ['改造設計・製作', 300000], ['現地作業（休日2日×2名）', 240000], ['管理費', 60000]],
    answer: 1,
    exp: '追加I/Oはわずか4点でも、<b>既設プログラムの解析（コメント・図面が無いとさらに増える）</b>と<b>休日の現地作業</b>が費用の大半です。目安で約11人日（約70万円）＋経費となり、80万円は妥当な範囲。改造は「規模の割に高く見える」のが普通です。',
  },
];

export function calcEstimate(s, k = DEFAULT_COEF) {
  const design = k.designBase + k.designPerIo * s.io;
  const make = {
    'I/O割付・I/O表': s.io * k.ioPer,
    '自動運転シーケンス': s.steps * k.perStep,
    '手動・原点復帰回路': s.act * k.perAct,
    '異常処理・アラーム': s.alarm * k.perAlarm,
    '位置決め・サーボ': s.axis * k.perAxis,
    'HMI（タッチパネル）作画': s.hmi * k.perHmi,
    '通信（上位・ロボット等）': s.comm * k.perComm,
    '安全回路': k.safety[s.safety] || 0,
  };
  const reuseF = 1 - (s.reuse / 100) * 0.6;
  let makeSum = 0;
  for (const key in make) { make[key] *= reuseF; makeSum += make[key]; }
  const debug = makeSum * k.debugRatio;
  const docs = k.docBase + k.docPerHmi * s.hmi;
  const analysis = s.analysis;
  const site = s.siteDays * s.sitePeople;
  const sub = design + makeSum + debug + docs + analysis + site;
  const mgmt = sub * k.mgmtRatio;
  const total = sub + mgmt;
  const rows = [
    ['仕様打合せ・基本設計', design],
    ...Object.entries(make).filter(([, v]) => v > 0),
    ['机上デバッグ（シミュレーション）', debug],
    ['既設プログラム解析', analysis],
    ['書類（I/O表・取説・コメント整備）', docs],
    ['現地立上げ・試運転', site],
    ['管理費', mgmt],
  ].filter(([, v]) => v > 0);
  const steps = Math.round(s.io * 12 + s.steps * 25 + s.alarm * 8 + s.axis * 150 + s.act * 10);
  return { rows, total, cost: total * k.rate, expense: site * k.expense, steps, offDesk: design + makeSum + debug + docs + analysis };
}

const yen = (v) => Math.round(v / 10000).toLocaleString() + ' 万円';

export function mountEstimate(container, lessonId) {
  const root = h('div', { class: 'est-root' });
  container.appendChild(root);
  const nav = h('div', { class: 'est-nav' },
    ...[['7-1', '規模の見方'], ['7-2', '見積の内訳と相場観'], ['7-3', '計算ツール'], ['7-4', '妥当性チェック演習']].map(([id, t]) =>
      h('a', { href: '#/estimate/' + id, class: 'est-tab' + (id === (lessonId || '7-1') ? ' cur' : '') + (progress.done(id) ? ' done' : '') }, `${progress.done(id) ? '✔ ' : ''}${id} ${t}`)));
  root.appendChild(nav);
  const body = h('div', { class: 'est-body' });
  root.appendChild(body);
  const id = lessonId || '7-1';
  if (id === '7-1') page71(body);
  if (id === '7-2') page72(body);
  if (id === '7-3') page73(body);
  if (id === '7-4') page74(body);
  return { destroy() { root.remove(); } };
}

function doneBtn(id, next) {
  return h('div', { class: 'ls-done' }, h('button', { class: 'btn primary', onclick: () => { progress.mark(id); toast(`レッスン ${id} 修了！`, 'ok'); location.hash = next; } }, '理解した → 次へ'));
}

function page71(b) {
  let mySteps = null;
  try { const p = JSON.parse(localStorage.getItem('plctrain.lesson.6-1') || 'null'); if (p) mySteps = p.rows.reduce((a, r) => a + r.cells.filter((c) => c && c.t !== 'H').length, 0); } catch { /* なし */ }
  b.append(h('div', { class: 'doc', html: `
<h2>7-1 プログラムの「規模」はどう測る？</h2>
<p>見積の妥当性を判断するには、まず<b>どれくらいの量の仕事か</b>を自分で見積もれることが大切です。PLCソフトの規模を表す代表的な指標は次のとおりです。</p>
<table class="tbl">
<tr><th>指標</th><th>意味</th><th>見方のポイント</th></tr>
<tr><td><b>I/O点数</b></td><td>入力＋出力の数（センサ・スイッチ・バルブ・ランプ…）</td><td>最も早い段階で分かる。<b>I/O表</b>から数える。規模感の第一指標</td></tr>
<tr><td><b>工程数</b></td><td>自動運転の動作ステップの数（例：搬入→クランプ→加工→アンクランプ→搬出）</td><td>タイムチャート・フローチャートで数える。<b>ソフト工数に最も効く</b></td></tr>
<tr><td><b>アクチュエータ数</b></td><td>シリンダ・モータなど動くものの数</td><td>1つごとに手動操作・原点復帰・異常検出が必要</td></tr>
<tr><td><b>アラーム数</b></td><td>異常の種類（タイムアウト・センサ異常・過負荷…）</td><td>品質の高いソフトほど多い。<b>正常動作より異常処理の方が回路が多い</b>ことも</td></tr>
<tr><td><b>軸数・通信・HMI画面数</b></td><td>サーボ・ロボット・上位通信・タッチパネル</td><td>1つあたりの工数が大きい“重い”要素</td></tr>
<tr><td><b>ステップ数</b></td><td>プログラムの命令の量（このエディタのステータスバーに表示）</td><td>出来上がった後の実績値。小規模装置で数千、大規模ラインで数万〜数十万</td></tr>
</table>
<p>参考：第6章の自動運転プログラム（I/O 17点・工程3つ）は約<b>60ステップ</b>。${mySteps !== null ? `あなたが6-1で作ったプログラムは命令 <b>${mySteps}</b> 個でした。` : ''} 実際の設備では、手動操作・原点復帰・アラーム・タッチパネル連携などで<b>10〜50倍</b>に膨らみます。</p>
<div class="note">💡 <b>「I/O点数 × 単価」だけで見積もる</b>メーカーもありますが、同じI/O点数でも工程やサーボの数で工数は大きく変わります。<b>工程数・軸数・通信・HMI</b>も必ず確認しましょう。</div>` }));
  b.appendChild(h('h3', {}, '確認クイズ'));
  b.appendChild(buildQuiz([
    { q: 'ソフト工数に最も大きく影響するのは？', opts: ['I/O点数だけ', '工程数・軸数・通信などの「動作の複雑さ」', '制御盤の大きさ'], a: 1 },
    { q: '見積もりの初期段階で一番早く分かる規模の指標は？', opts: ['ステップ数', 'I/O点数', 'アラーム数'], a: 1, exp: 'I/O表は機械設計と同時に作られるので、最初に分かります。' },
  ], () => b.appendChild(doneBtn('7-1', '#/estimate/7-2'))));
}

function page72(b) {
  b.append(h('div', { class: 'doc', html: `
<h2>7-2 見積の内訳と相場観</h2>
<p>PLCソフトの見積は、ほとんどが<b>人件費（工数 × 単価）</b>です。工数は「人日（1人が1日働く量）」で数えます。</p>
<h3>一般的な内訳</h3>
<table class="tbl">
<tr><th>項目</th><th>内容</th><th>全体に占める割合（目安）</th></tr>
<tr><td>仕様打合せ・設計</td><td>動作仕様の確認、I/O割付、タイムチャート、構造設計</td><td>10〜20%</td></tr>
<tr><td>製作（ラダー・HMI）</td><td>プログラム作成、タッチパネル作画、通信設定</td><td>30〜45%</td></tr>
<tr><td>机上デバッグ</td><td>シミュレーションでの動作確認</td><td>5〜15%</td></tr>
<tr><td>現地立上げ・試運転</td><td>実機での調整、タクト調整、立会い</td><td>20〜40%（<b>最もブレる</b>）</td></tr>
<tr><td>書類</td><td>I/O表、取扱説明書、コメント整備、完成図</td><td>5〜10%</td></tr>
<tr><td>管理費・経費</td><td>プロジェクト管理、旅費・宿泊</td><td>別途〜10%</td></tr></table>
<h3>単価の相場観（目安）</h3>
<ul><li>FAソフト技術者の単価：<b>5〜8万円/人日</b>程度（地域・会社規模・技術レベルで差。休日・夜間は割増）</li>
<li>1人月 ≒ 20人日 ≒ 100〜160万円</li>
<li>現地作業は旅費・宿泊が別途。遠方・海外は大きく上がる</li></ul>
<p class="note">⚠ 数字はあくまで学習用の目安です。<b>自社の過去の発注実績</b>（I/O点数・工程数・金額）を表にしておくと、最も信頼できる「物差し」になります。</p>
<h3>見積書のチェックリスト</h3>
<ol>
<li><b>内訳</b>があるか（「一式」だけになっていないか）</li>
<li><b>前提条件</b>：仕様凍結の時期、仕様変更時の扱い（追加費用の条件）</li>
<li><b>範囲</b>：HMI・通信・安全回路・ロボット側プログラムは含まれるか。<b>「含まれないもの」</b>の記載</li>
<li><b>立上げ日数の根拠</b>と、延長した場合の単価</li>
<li><b>納品物</b>：プログラム（ソース）、コメント、I/O表、取説。<b>プロテクト（パスワード）をかけないこと</b>、著作権・改造の可否</li>
<li><b>保証</b>：不具合対応の期間・範囲</li>
<li>支給品（PLC本体・タッチパネル・ソフトライセンス）は誰が用意するか</li></ol>
<div class="note">💡 安すぎる見積は<b>範囲の抜け</b>や<b>立上げ不足</b>のサイン。後から「追加費用」「品質不足（コメント無し・異常処理が甘い）」として跳ね返ってきます。</div>` }));
  b.appendChild(h('h3', {}, '確認クイズ'));
  b.appendChild(buildQuiz([
    { q: '見積の中で、最も金額がブレやすい項目は？', opts: ['書類作成', '現地立上げ・試運転', '管理費'], a: 1, exp: '機械側の完成度・調整の難しさ・仕様変更で大きく変わります。日数の根拠と延長時の扱いを確認しましょう。' },
    { q: '納品物で特に確認すべきことは？', opts: ['プログラムにプロテクトがかかっていないか、コメントが付いているか', '紙の色', 'PLCの色'], a: 0, exp: 'プロテクトがかかっていると、自社で保全・改造ができなくなります。' },
    { q: '単価6万円/人日で40人日の見積。人件費はいくら？', opts: ['24万円', '240万円', '2400万円'], a: 1 },
  ], () => b.appendChild(doneBtn('7-2', '#/estimate/7-3'))));
}

function estimateForm(b, init, k = { ...DEFAULT_COEF }) {
  const s = { ...init };
  const out = h('div', { class: 'est-out' });
  const field = (key, label, unit, max = 1000, note) => {
    const inp = h('input', { type: 'number', value: s[key], min: 0, max, class: 'num-in' });
    inp.oninput = () => { s[key] = Math.max(0, +inp.value || 0); render(); };
    return h('div', { class: 'est-field' }, h('label', {}, label), inp, h('span', { class: 'unit' }, unit), note ? h('span', { class: 'note' }, note) : null);
  };
  const safeSel = h('select', {}, h('option', { value: 0 }, 'なし（非常停止のみ）'), h('option', { value: 1 }, '安全リレー・ドアSW程度'), h('option', { value: 2 }, '安全PLC・ライトカーテン等'));
  safeSel.value = s.safety; safeSel.onchange = () => { s.safety = +safeSel.value; render(); };
  const rate = h('input', { type: 'number', value: k.rate, step: 5000, class: 'num-in' });
  rate.oninput = () => { k.rate = +rate.value || 0; render(); };
  const form = h('div', { class: 'est-form' },
    h('h3', {}, '装置の仕様'),
    field('io', 'I/O点数', '点', 4096, '入力＋出力'),
    field('steps', '自動運転の工程数', '工程'),
    field('act', 'アクチュエータ数', '個', 500, 'シリンダ・モータ等'),
    field('alarm', 'アラーム数', '種類'),
    field('axis', 'サーボ・位置決め軸数', '軸'),
    field('hmi', 'タッチパネル画面数', '画面'),
    field('comm', '通信（上位・ロボット等）', '系統'),
    h('div', { class: 'est-field' }, h('label', {}, '安全回路'), safeSel),
    field('reuse', '既存プログラムの流用率', '%', 100),
    field('analysis', '既設プログラム解析', '人日', 100, '改造案件のみ'),
    field('siteDays', '現地立上げ日数', '日'),
    field('sitePeople', '現地立上げ人数', '人'),
    h('h3', {}, '単価'),
    h('div', { class: 'est-field' }, h('label', {}, '技術者単価'), rate, h('span', { class: 'unit' }, '円/人日')));
  const render = () => {
    const r = calcEstimate(s, k);
    const max = Math.max(...r.rows.map((x) => x[1]));
    out.innerHTML = '';
    out.append(
      h('h3', {}, '目安の工数と金額'),
      h('table', { class: 'tbl est-tbl' }, h('tr', {}, h('th', {}, '項目'), h('th', {}, '人日'), h('th', {}, '')),
        ...r.rows.map(([n, v]) => h('tr', {}, h('td', {}, n), h('td', { class: 'num' }, v.toFixed(1)), h('td', {}, h('div', { class: 'bar', style: { width: (v / max * 160) + 'px' } })))),
        h('tr', { class: 'sum' }, h('td', {}, '合計'), h('td', { class: 'num' }, r.total.toFixed(1)), h('td', {}, ''))),
      h('div', { class: 'est-big' }, '人件費 目安：', h('b', {}, yen(r.cost)), `　＋ 現地経費 ${yen(r.expense)}`),
      h('div', { class: 'est-range' }, `幅を持たせると：${yen(r.cost * 0.8)} 〜 ${yen(r.cost * 1.3)}（±の要因：仕様の確定度、機械の完成度、メーカーの標準化度）`),
      h('div', { class: 'note' }, `参考：想定プログラム規模 約 ${r.steps.toLocaleString()} ステップ（机上作業 ${r.offDesk.toFixed(1)}人日 → ${Math.round(r.steps / Math.max(0.1, r.offDesk))} ステップ/人日）`));
  };
  render();
  b.appendChild(h('div', { class: 'est-grid' }, form, out));
  return { s, k, render };
}

function page73(b) {
  b.append(h('div', { class: 'doc', html: `<h2>7-3 見積もり計算ツール</h2>
<p>装置の仕様を入れると、工数と金額の<b>目安</b>を計算します。メーカーの見積と並べて、<b>どの項目が大きく違うか</b>を見るのが使い方のコツです。</p>
<p class="note">⚠ 係数は学習用の目安です。下の「係数の詳細」で、自社の実績に合わせて調整してください。</p>` }));
  const f = estimateForm(b, { io: 64, steps: 12, act: 8, alarm: 30, axis: 0, hmi: 6, comm: 1, safety: 1, reuse: 0, analysis: 0, siteDays: 4, sitePeople: 1 });
  const det = h('details', { class: 'coef' }, h('summary', {}, '係数の詳細（社内実績に合わせて調整）'));
  const tbl = h('table', { class: 'tbl' });
  const names = { designPerIo: '設計：I/O 1点あたり', perStep: '工程1つあたり', perAct: 'アクチュエータ1つあたり', perAlarm: 'アラーム1つあたり', perAxis: 'サーボ1軸あたり', perHmi: 'HMI 1画面あたり', perComm: '通信1系統あたり', debugRatio: 'デバッグ比率（製作の何倍）', mgmtRatio: '管理費比率', expense: '現地経費（円/人日）' };
  for (const [key, label] of Object.entries(names)) {
    const inp = h('input', { type: 'number', value: f.k[key], step: 0.05, class: 'num-in' });
    inp.oninput = () => { f.k[key] = +inp.value || 0; f.render(); };
    tbl.appendChild(h('tr', {}, h('td', {}, label), h('td', {}, inp), h('td', {}, key.includes('Ratio') ? '' : key === 'expense' ? '円' : '人日')));
  }
  det.appendChild(tbl);
  b.appendChild(det);
  b.appendChild(doneBtn('7-3', '#/estimate/7-4'));
}

function page74(b) {
  b.append(h('div', { class: 'doc', html: `<h2>7-4 演習：この見積は妥当？</h2>
<p>3つのメーカー見積について、「安すぎる／妥当な範囲／高すぎる（要確認）」を判断してください。計算ツールに仕様を読み込んで比較できます。</p>` }));
  const state = CASES.map(() => false);
  for (const [i, c] of CASES.entries()) {
    const sum = c.quote.reduce((a, [, v]) => a + v, 0);
    const card = h('div', { class: 'case' },
      h('h3', {}, c.title),
      h('div', { class: 'case-grid' },
        h('table', { class: 'tbl' }, h('tr', {}, h('th', { colspan: 2 }, '仕様')),
          ...[['I/O点数', c.spec.io + '点'], ['工程数', c.spec.steps], ['アクチュエータ', c.spec.act], ['アラーム', c.spec.alarm], ['サーボ軸', c.spec.axis], ['HMI画面', c.spec.hmi], ['通信', c.spec.comm + '系統'], ['安全回路', ['なし', '安全リレー', '安全PLC'][c.spec.safety]], ['既設解析', c.spec.analysis ? c.spec.analysis + '人日相当' : '—'], ['現地', `${c.spec.siteDays}日×${c.spec.sitePeople}名`]].map(([a, v]) => h('tr', {}, h('td', {}, a), h('td', {}, String(v))))),
        h('table', { class: 'tbl' }, h('tr', {}, h('th', { colspan: 2 }, 'メーカー見積')),
          ...c.quote.map(([n, v]) => h('tr', {}, h('td', {}, n), h('td', { class: 'num' }, yen(v)))),
          h('tr', { class: 'sum' }, h('td', {}, '合計'), h('td', { class: 'num' }, yen(sum))))));
    const calcBox = h('div', {});
    card.appendChild(h('button', { class: 'btn small', onclick: () => { calcBox.innerHTML = ''; estimateForm(calcBox, c.spec); } }, '🧮 計算ツールで比較する'));
    card.appendChild(calcBox);
    card.appendChild(buildQuiz([{ q: 'この見積の判断は？', opts: ['安すぎる（範囲の抜け・後からの追加に注意）', '妥当な範囲', '高すぎる（内訳と前提を確認）'], a: c.answer, exp: c.exp }], () => { state[i] = true; if (state.every(Boolean)) { b.appendChild(doneBtn('7-4', '#/')); } }));
    b.appendChild(card);
  }
}
