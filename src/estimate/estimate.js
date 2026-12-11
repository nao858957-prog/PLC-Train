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
  // ---- 検査装置用（仮の値。社内実績で校正すること） ----
  instrNew: 3.0,     // 初めて使う計測器1台：通信仕様の調査・コマンド実装・エラー/タイムアウト処理
  instrKnown: 1.0,   // 使ったことのある計測器1台：既存の通信部品を流用
  perItem: 0.15,     // 検査項目1つ：条件設定・判定（上下限）・表示・記録列
  perCh: 0.03,       // 測定点の切替1ch：リレーマトリクス・接触確認
  perCam: 1.0,       // カメラ1台：トリガ・結果受け渡し・PLC/PC連携
  perTool: 0.5,      // 画像検査ツール1つ：位置補正・有無・寸法・キズ・文字読取
  perKind: 0.3,      // 品種1つ：レシピ（検査条件・判定値）切替
  perKindCam: 0.5,   // 品種×カメラ：マスター登録・閾値調整
  data: [0, 1.5, 4.0, 7.0],      // データ記録：なし／CSV／シリアル紐付け＋サーバ保存／DB・MES連携
  pcApp: [0, 5.0, 12.0],         // PC検査ソフト：なし／既存ベース改造／新規
  perPcScreen: 0.8,  // PC検査ソフト1画面
  checkMode: 2.0,    // 日常点検・マスターワーク確認モード
  hvSafety: 1.5,     // 高電圧の安全（扉インターロック・試験中表示・放電確認）
};

// 検査装置の入力項目（搬送・組立のときは0）
export const INSP_DEFAULT = { type: 'conv', instrNew: 0, instrKnown: 0, items: 0, ch: 0, cams: 0, tools: 0, kinds: 1, data: 0, pcApp: 0, pcScreens: 0, check: 0, hv: 0, tune: 0 };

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
  {
    id: 'D', title: 'ケースD：モータ巻線の検査装置（絶縁抵抗・耐電圧＋インパルス巻線試験、PCでデータ保存）',
    spec: { type: 'insp', io: 48, steps: 6, act: 6, alarm: 30, axis: 0, hmi: 0, comm: 0, safety: 1, reuse: 0, analysis: 0, siteDays: 5, sitePeople: 1,
      instrNew: 1, instrKnown: 1, items: 12, ch: 6, cams: 0, tools: 0, kinds: 5, data: 2, pcApp: 2, pcScreens: 6, check: 1, hv: 1, tune: 4 },
    detail: '計測器：絶縁抵抗・耐電圧試験器（メーカーで使用実績あり）、インパルス巻線試験器（初めて使う機種）／測定する巻線の切替6ch／5品種／シリアル番号と測定値をサーバに保存／PC検査画面は新規作成',
    quote: [['PLCソフト設計・製作 一式', 1200000], ['現地立上げ（5日×1名）', 300000], ['旅費', 80000]],
    note: '※PC側検査ソフト、データ保存、マスター波形の登録は別途ご相談',
    answer: 0,
    exp: '目安は約67人日（約400万円）。見積の158万円は、<b>PLCの部分だけ</b>の目安（約33人日・約200万円）にも届きません。しかも注記で<b>PC検査ソフト・データ保存・マスター波形の登録が範囲外</b>になっています。検査装置の工数の多くはこの部分なので、発注後に大きな追加費用になる典型です。<b>範囲外の項目の見積を同時に出してもらい</b>、総額で比べましょう。',
  },
  {
    id: 'E', title: 'ケースE：画像外観検査装置（画像処理装置 カメラ2台・8品種）',
    spec: { type: 'insp', io: 40, steps: 5, act: 4, alarm: 25, axis: 0, hmi: 4, comm: 0, safety: 1, reuse: 0, analysis: 0, siteDays: 5, sitePeople: 1,
      instrNew: 0, instrKnown: 0, items: 6, ch: 0, cams: 2, tools: 6, kinds: 8, data: 1, pcApp: 0, pcScreens: 0, check: 1, hv: 0, tune: 5 },
    detail: '画像処理装置1台＋カメラ2台／検査ツール6つ（位置補正・有無・寸法・キズ・文字読取など）／8品種／判定結果をCSVで保存／マスターワークでの始業点検あり',
    quote: [['PLCソフト設計・製作', 900000], ['画像処理プログラム作成（カメラ2台）', 800000], ['品種登録・閾値調整（8品種）', 600000], ['現地立上げ・条件出し（10日×1名）', 600000], ['管理費', 200000]],
    note: '※追加品種：1品種あたり 7万円／量産開始後1か月の閾値調整を含む',
    answer: 1,
    exp: '目安は約51人日（約310万円＋経費）で、見積の310万円とほぼ同じ。<b>品種ごとの登録・調整や条件出しの日数が内訳で分かれており</b>、追加品種の単価や量産後の調整期間まで書いてある、良い見積の例です。画像検査は量産が始まってから<b>過検出（良品をNGにする）・見逃し</b>の調整が必ず発生するので、この「調整期間」の記載があるかが重要です。',
  },
];

export function calcEstimate(s0, k = DEFAULT_COEF) {
  const s = { ...INSP_DEFAULT, ...s0 };
  const insp = s.type === 'insp';
  const design = k.designBase + k.designPerIo * s.io + (insp ? 0.05 * s.items : 0);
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
  if (insp) {
    Object.assign(make, {
      '計測器の通信・制御': s.instrNew * k.instrNew + s.instrKnown * k.instrKnown,
      '検査項目（条件・判定・表示）': s.items * k.perItem,
      '測定点の切替（リレーマトリクス）': s.ch * k.perCh,
      '画像検査（カメラ・ツール作成）': s.cams * k.perCam + s.tools * k.perTool,
      '品種切替（レシピ）': Math.max(0, s.kinds - 1) * k.perKind,
      '品種別の画像マスター登録・閾値調整': s.cams ? s.kinds * s.cams * k.perKindCam : 0,
      'データ記録・トレーサビリティ': k.data[s.data] || 0,
      'PC検査ソフト': s.pcApp ? (k.pcApp[s.pcApp] || 0) + s.pcScreens * k.perPcScreen : 0,
      '日常点検・校正モード': s.check ? k.checkMode : 0,
      '高電圧の安全回路': s.hv ? k.hvSafety : 0,
    });
  }
  const reuseF = 1 - (s.reuse / 100) * 0.6;
  let makeSum = 0;
  for (const key in make) { make[key] *= reuseF; makeSum += make[key]; }
  const debug = makeSum * k.debugRatio;
  const docs = k.docBase + k.docPerHmi * s.hmi + (insp ? 0.03 * s.items + (s.pcApp ? 1 : 0) : 0);
  const tune = insp ? s.tune : 0;
  const analysis = s.analysis;
  const site = s.siteDays * s.sitePeople;
  const sub = design + makeSum + debug + docs + analysis + site + tune;
  const mgmt = sub * k.mgmtRatio;
  const total = sub + mgmt;
  const rows = [
    ['仕様打合せ・基本設計', design],
    ...Object.entries(make).filter(([, v]) => v > 0),
    ['机上デバッグ（シミュレーション）', debug],
    ['既設プログラム解析', analysis],
    ['書類（I/O表・取説・コメント整備）', docs],
    ['現地立上げ・試運転', site],
    ['条件出し・相関確認（サンプル評価）', tune],
    ['管理費', mgmt],
  ].filter(([, v]) => v > 0);
  const steps = Math.round(s.io * 12 + s.steps * 25 + s.alarm * 8 + s.axis * 150 + s.act * 10 + (insp ? s.items * 15 + (s.instrNew + s.instrKnown) * 200 + s.cams * 80 : 0));
  return { rows, total, cost: total * k.rate, expense: (site + tune) * k.expense, steps, offDesk: design + makeSum + debug + docs + analysis };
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
<h3>検査装置（電気試験・画像検査）の規模の見方</h3>
<p>検査装置は<b>I/O点数や工程数が少ないのに、ソフト工数が大きい</b>のが特徴です。搬送装置と同じ物差しで見ると、見積が「高すぎる」ように見えてしまいます。</p>
<table class="tbl">
<tr><th>指標</th><th>なぜ効く？</th></tr>
<tr><td><b>計測器の台数・機種</b></td><td>絶縁抵抗・耐電圧試験器、インパルス巻線試験器などは、通信コマンドで条件設定・測定開始・結果読出しを行う。<b>初めての機種は通信仕様の調査から</b></td></tr>
<tr><td><b>検査項目数</b></td><td>項目ごとに条件・判定値（上下限）・表示・保存列が必要</td></tr>
<tr><td><b>品種数</b></td><td>品種ごとに判定値を切替。画像やインパルス試験では<b>品種ごとにマスター（良品の基準）の登録と調整</b>が必要</td></tr>
<tr><td><b>カメラ台数・検査ツール数</b></td><td>画像処理装置の検査フロー作成・照明やピントの調整・閾値の決め込み</td></tr>
<tr><td><b>データ記録・PC検査ソフト</b></td><td>シリアル番号と測定値の紐付け、サーバ保存、検査画面。<b>PCソフトがあると一気に増える</b></td></tr>
<tr><td><b>条件出し・相関確認</b></td><td>良品・NGサンプルで判定値を決める作業。<b>サンプルと判定基準を誰が用意するか</b>で日数が大きく変わる</td></tr>
</table>
<div class="note">💡 <b>「I/O点数 × 単価」だけで見積もる</b>メーカーもありますが、同じI/O点数でも工程やサーボの数で工数は大きく変わります。<b>工程数・軸数・通信・HMI</b>も必ず確認しましょう。</div>` }));
  b.appendChild(h('h3', {}, '確認クイズ'));
  b.appendChild(buildQuiz([
    { q: 'ソフト工数に最も大きく影響するのは？', opts: ['I/O点数だけ', '工程数・軸数・通信などの「動作の複雑さ」', '制御盤の大きさ'], a: 1 },
    { q: '見積もりの初期段階で一番早く分かる規模の指標は？', opts: ['ステップ数', 'I/O点数', 'アラーム数'], a: 1, exp: 'I/O表は機械設計と同時に作られるので、最初に分かります。' },
    { q: '画像検査装置で「品種が4→12に増えます」と言われた。大きく増える工数は？', opts: ['I/O割付', '品種ごとのマスター登録・閾値調整', '非常停止回路'], a: 1, exp: '品種×カメラの数だけ登録・調整が必要です。追加品種の単価を見積で確認しましょう。' },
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
<h3>検査装置の見積で追加で確認すること</h3>
<table class="tbl">
<tr><th>機器（例）</th><th>工数に効くポイント</th></tr>
<tr><td>絶縁抵抗・耐電圧試験器<br><small>（例：菊水電子工業の試験器）</small></td><td>試験条件（電圧・時間・判定値）を<b>PCから通信で設定するか、本体に登録した条件を番号で呼び出すか</b>／高電圧の安全回路（扉インターロック・試験中表示・放電確認）／接触不良の検出方法／試験時間がタクトに入る</td></tr>
<tr><td>インパルス巻線試験器<br><small>（例：日置電機の試験器）</small></td><td>品種ごとに<b>良品のマスター波形</b>の取得が必要／判定値の決め込みに良品・不良品サンプルが要る／波形データまで保存するか</td></tr>
<tr><td>画像処理装置<br><small>（例：キーエンス XGシリーズ）</small></td><td>検査フローはPLCとは別の専用ソフトで作成／照明・カメラ位置の調整／品種ごとの登録／<b>量産開始後の過検出・見逃しの調整期間</b>／PLCとの結果受け渡し（Ethernet・I/O）</td></tr>
<tr><td>PC検査ソフト</td><td>ソースコードは納品されるか／開発環境・ランタイムのライセンス／PCのOS更新・故障時の再構築手順／データの保存形式・保存先・保存期間</td></tr>
</table>
<ol>
<li><b>判定基準（上下限値・限度見本）は誰が決めるか</b>：多くは発注側の品質部門。決まらないと立上げが延びる</li>
<li><b>サンプル（良品・限度見本・不良品）を誰が・いつ用意するか</b></li>
<li><b>計測器の通信部分は誰が作るか</b>（計測器メーカー・装置メーカー・社内）</li>
<li>繰返し測定のばらつき確認（同じワークを何度測っても同じ結果か）を範囲に含むか</li>
<li>追加品種の単価と、量産開始後の調整期間</li></ol>
<div class="note">💡 安すぎる見積は<b>範囲の抜け</b>や<b>立上げ不足</b>のサイン。後から「追加費用」「品質不足（コメント無し・異常処理が甘い）」として跳ね返ってきます。</div>` }));
  b.appendChild(h('h3', {}, '確認クイズ'));
  b.appendChild(buildQuiz([
    { q: '見積の中で、最も金額がブレやすい項目は？', opts: ['書類作成', '現地立上げ・試運転', '管理費'], a: 1, exp: '機械側の完成度・調整の難しさ・仕様変更で大きく変わります。日数の根拠と延長時の扱いを確認しましょう。' },
    { q: '納品物で特に確認すべきことは？', opts: ['プログラムにプロテクトがかかっていないか、コメントが付いているか', '紙の色', 'PLCの色'], a: 0, exp: 'プロテクトがかかっていると、自社で保全・改造ができなくなります。' },
    { q: '単価6万円/人日で40人日の見積。人件費はいくら？', opts: ['24万円', '240万円', '2400万円'], a: 1 },
    { q: '検査装置の見積に「PC検査ソフト・データ保存は別途」とある。どう対応する？', opts: ['安いのでそのまま発注', '範囲外の項目も同時に見積を取り、総額で比べる', 'PLCだけで判定するよう指示する'], a: 1, exp: '検査装置ではPCソフト・データ保存が工数の大きな部分を占めます。総額で比較しないと判断を誤ります。' },
  ], () => b.appendChild(doneBtn('7-2', '#/estimate/7-3'))));
}

function estimateForm(b, init, k = { ...DEFAULT_COEF }) {
  const s = { ...INSP_DEFAULT, ...init };
  const out = h('div', { class: 'est-out' });
  const field = (key, label, unit, max = 1000, note) => {
    const inp = h('input', { type: 'number', value: s[key], min: 0, max, class: 'num-in' });
    inp.oninput = () => { s[key] = Math.max(0, +inp.value || 0); render(); };
    return h('div', { class: 'est-field' }, h('label', {}, label), inp, h('span', { class: 'est-unit' }, unit), note ? h('span', { class: 'note' }, note) : null);
  };
  const safeSel = h('select', {}, h('option', { value: 0 }, 'なし（非常停止のみ）'), h('option', { value: 1 }, '安全リレー・ドアSW程度'), h('option', { value: 2 }, '安全PLC・ライトカーテン等'));
  safeSel.value = s.safety; safeSel.onchange = () => { s.safety = +safeSel.value; render(); };
  const sel = (key, opts) => {
    const e = h('select', {}, ...opts.map((o, i) => h('option', { value: i }, o)));
    e.value = s[key]; e.onchange = () => { s[key] = +e.value; render(); };
    return e;
  };
  const chk = (key, label) => {
    const e = h('input', { type: 'checkbox', checked: !!s[key] });
    e.onchange = () => { s[key] = e.checked ? 1 : 0; render(); };
    return h('div', { class: 'est-field' }, h('label', {}, label), e);
  };
  const inspBox = h('div', { class: 'est-insp' + (s.type === 'insp' ? '' : ' hidden') },
    h('h3', {}, '検査装置の仕様'),
    field('instrNew', '計測器（初めて使う機種）', '台', 20, '通信仕様の調査から'),
    field('instrKnown', '計測器（使用実績あり）', '台', 20, '通信部品を流用'),
    field('items', '検査項目数', '項目', 500, '判定する測定値の数'),
    field('ch', '測定点の切替', 'ch', 1000, 'リレーマトリクス等'),
    field('cams', 'カメラ台数', '台', 20),
    field('tools', '画像検査ツール数', 'ツール', 200, '全カメラの合計'),
    field('kinds', '品種数', '品種', 200),
    h('div', { class: 'est-field' }, h('label', {}, 'データ記録'), sel('data', ['なし', 'CSVで保存', 'シリアル紐付け＋サーバ保存', 'DB・MES連携'])),
    h('div', { class: 'est-field' }, h('label', {}, 'PC検査ソフト'), sel('pcApp', ['なし（PLC・計測器で判定）', 'あり（既存ソフトの改造）', 'あり（新規作成）'])),
    field('pcScreens', 'PC検査ソフトの画面数', '画面', 100),
    chk('check', '日常点検・校正モード'),
    chk('hv', '高電圧の試験あり（耐電圧等）'),
    field('tune', '条件出し・相関確認', '人日', 100, '良品・NGサンプルでの評価'));
  const typeSel = h('select', {}, h('option', { value: 'conv' }, '搬送・組立装置'), h('option', { value: 'insp' }, '検査装置（電気試験・画像検査）'));
  typeSel.value = s.type;
  typeSel.onchange = () => { s.type = typeSel.value; inspBox.classList.toggle('hidden', s.type !== 'insp'); render(); };
  const rate = h('input', { type: 'number', value: k.rate, step: 5000, class: 'num-in' });
  rate.oninput = () => { k.rate = +rate.value || 0; render(); };
  const form = h('div', { class: 'est-form' },
    h('div', { class: 'est-field' }, h('label', {}, h('b', {}, '装置の種類')), typeSel),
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
    inspBox,
    h('h3', {}, '単価'),
    h('div', { class: 'est-field' }, h('label', {}, '技術者単価'), rate, h('span', { class: 'est-unit' }, '円/人日')));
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

const ASSUMPTIONS = `<h4>計算の前提（係数はすべて学習用の仮の値です）</h4>
<ul>
<li>係数は一般的な相場感から置いた<b>仮の値</b>で、統計データの裏付けはありません。<b>社内の発注実績で校正</b>して使います</li>
<li>想定：三菱系PLC＋タッチパネル（またはPC）、中堅の技術者が担当、<b>仕様はおおむね固まってから着手</b>、流用できる自社標準なし（流用率0%）</li>
<li>工数＝ 設計 ＋ 製作（数量×係数の合計）＋ 机上デバッグ（製作の25%）＋ 書類 ＋ 現地 ＋ 管理費（10%）</li>
<li>流用率は「流用率×60%」だけ製作を減らす（流用しても確認・修正が残るため）</li>
<li>単価 6万円/人日（協力会社の技術者単価 5〜8万円の中間）、現地経費 1.5万円/人日は別</li>
</ul>
<h4>検査装置の係数の考え方</h4>
<ul>
<li><b>計測器</b>：初めての機種は3人日（通信マニュアル調査・コマンド実装・エラー/タイムアウト・リモート/ローカル切替）、実績のある機種は1人日</li>
<li><b>検査項目</b>：1項目0.15人日（条件設定・上下限判定・表示・記録列の追加）</li>
<li><b>画像</b>：カメラ1台1人日＋ツール1つ0.5人日。さらに<b>品種×カメラごとに0.5人日</b>（マスター登録・閾値調整）。品種が多い画像検査は、ここが一番効きます</li>
<li><b>PC検査ソフト</b>：既存ソフトの改造5人日／新規12人日＋1画面0.8人日。データ記録はCSV 1.5人日〜DB・MES連携 7人日</li>
<li><b>条件出し・相関確認</b>は計算せず、人日で直接入れる（サンプルの準備状況・判定基準の決まり具合で大きく変わるため）</li>
</ul>`;

const PRESETS = [
  ['搬送装置の例', { type: 'conv', io: 64, steps: 12, act: 8, alarm: 30, axis: 0, hmi: 6, comm: 1, safety: 1, reuse: 0, analysis: 0, siteDays: 4, sitePeople: 1 }],
  ['電気検査の例（絶縁・耐電圧＋インパルス）', CASES.find((c) => c.id === 'D').spec],
  ['画像検査の例（カメラ2台・8品種）', CASES.find((c) => c.id === 'E').spec],
];

function page73(b) {
  b.append(h('div', { class: 'doc', html: `<h2>7-3 見積もり計算ツール</h2>
<p>装置の仕様を入れると、工数と金額の<b>目安</b>を計算します。メーカーの見積と並べて、<b>どの項目が大きく違うか</b>を見るのが使い方のコツです。「装置の種類」で<b>検査装置</b>を選ぶと、計測器・検査項目・画像・データ記録などの入力欄が出ます。</p>
<p class="note">⚠ 係数は学習用の目安です。下の「計算の前提」と「係数の詳細」を確認し、自社の実績に合わせて調整してください。</p>` }));
  const k = { ...DEFAULT_COEF };
  const presetRow = h('div', { class: 'btn-row left' }, h('span', { class: 'note' }, '例を読み込む：'));
  const box = h('div', {});
  let f;
  const load = (spec) => { box.innerHTML = ''; f = estimateForm(box, spec, k); };
  for (const [label, spec] of PRESETS) presetRow.appendChild(h('button', { class: 'btn small', onclick: () => load(spec) }, label));
  b.append(presetRow, box);
  load(PRESETS[0][1]);
  b.appendChild(h('details', { class: 'coef' }, h('summary', {}, '📌 計算の前提（係数をどう決めたか）'), h('div', { class: 'doc', html: ASSUMPTIONS })));
  const det = h('details', { class: 'coef' }, h('summary', {}, '係数の詳細（社内実績に合わせて調整）'));
  const tbl = h('table', { class: 'tbl' });
  const names = {
    designPerIo: '設計：I/O 1点あたり', perStep: '工程1つあたり', perAct: 'アクチュエータ1つあたり', perAlarm: 'アラーム1つあたり', perAxis: 'サーボ1軸あたり', perHmi: 'HMI 1画面あたり', perComm: '通信1系統あたり',
    instrNew: '【検査】計測器（初めての機種）1台', instrKnown: '【検査】計測器（実績あり）1台', perItem: '【検査】検査項目1つ', perCh: '【検査】測定点の切替1ch', perCam: '【検査】カメラ1台', perTool: '【検査】画像ツール1つ', perKind: '【検査】品種1つ（レシピ）', perKindCam: '【検査】品種×カメラ（登録・調整）', perPcScreen: '【検査】PC検査ソフト1画面', checkMode: '【検査】日常点検・校正モード', hvSafety: '【検査】高電圧の安全回路',
    debugRatio: 'デバッグ比率（製作の何倍）', mgmtRatio: '管理費比率', expense: '現地経費（円/人日）',
  };
  for (const [key, label] of Object.entries(names)) {
    const inp = h('input', { type: 'number', value: k[key], step: 0.05, class: 'num-in' });
    inp.oninput = () => { k[key] = +inp.value || 0; f.render(); };
    tbl.appendChild(h('tr', {}, h('td', {}, label), h('td', {}, inp), h('td', {}, key.includes('Ratio') ? '' : key === 'expense' ? '円' : '人日')));
  }
  det.appendChild(tbl);
  b.appendChild(det);
  b.appendChild(doneBtn('7-3', '#/estimate/7-4'));
}

function page74(b) {
  b.append(h('div', { class: 'doc', html: `<h2>7-4 演習：この見積は妥当？</h2>
<p>メーカー見積について、「安すぎる／妥当な範囲／高すぎる（要確認）」を判断してください。計算ツールに仕様を読み込んで比較できます。ケースD・Eは検査装置です。</p>` }));
  const state = CASES.map(() => false);
  for (const [i, c] of CASES.entries()) {
    const sum = c.quote.reduce((a, [, v]) => a + v, 0);
    const card = h('div', { class: 'case' },
      h('h3', {}, c.title),
      c.detail ? h('p', { class: 'case-detail' }, '検査の内容：' + c.detail) : null,
      h('div', { class: 'case-grid' },
        h('table', { class: 'tbl' }, h('tr', {}, h('th', { colspan: 2 }, '仕様')),
          ...[...(c.spec.type === 'insp' ? [['検査項目', c.spec.items + '項目'], ['品種', c.spec.kinds + '品種'], ['条件出し', c.spec.tune + '人日相当']] : []), ['I/O点数', c.spec.io + '点'], ['工程数', c.spec.steps], ['アクチュエータ', c.spec.act], ['アラーム', c.spec.alarm], ['サーボ軸', c.spec.axis], ['HMI画面', c.spec.hmi], ['通信', c.spec.comm + '系統'], ['安全回路', ['なし', '安全リレー', '安全PLC'][c.spec.safety]], ['既設解析', c.spec.analysis ? c.spec.analysis + '人日相当' : '—'], ['現地', `${c.spec.siteDays}日×${c.spec.sitePeople}名`]].map(([a, v]) => h('tr', {}, h('td', {}, a), h('td', {}, String(v))))),
        h('table', { class: 'tbl' }, h('tr', {}, h('th', { colspan: 2 }, 'メーカー見積')),
          ...c.quote.map(([n, v]) => h('tr', {}, h('td', {}, n), h('td', { class: 'num' }, yen(v)))),
          h('tr', { class: 'sum' }, h('td', {}, '合計'), h('td', { class: 'num' }, yen(sum))),
          c.note ? h('tr', {}, h('td', { colspan: 2, class: 'note' }, c.note)) : null)));
    const calcBox = h('div', {});
    card.appendChild(h('button', { class: 'btn small', onclick: () => { calcBox.innerHTML = ''; estimateForm(calcBox, c.spec); } }, '🧮 計算ツールで比較する'));
    card.appendChild(calcBox);
    card.appendChild(buildQuiz([{ q: 'この見積の判断は？', opts: ['安すぎる（範囲の抜け・後からの追加に注意）', '妥当な範囲', '高すぎる（内訳と前提を確認）'], a: c.answer, exp: c.exp }], () => { state[i] = true; if (state.every(Boolean)) { b.appendChild(doneBtn('7-4', '#/')); } }));
    b.appendChild(card);
  }
}
