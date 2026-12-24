// 第1章ページ：制御盤3D・機器解説・テスター・トラブル演習
import { h, toast, progress } from '../ui.js';
import { Hardware, SCENARIOS, TP } from './hw.js';
import { Panel3D } from './panel3d.js';
import { COMPONENTS, TOUR_ORDER, SHORT } from './components.js';
import { mountLessonPanel } from '../lessons/lessonPanel.js';
import { openDrawings } from './drawings.js';
import { SensorBench } from './sensorBench.js';
import { PARTS, partOfComp } from '../seminar/data.js';

export const CH1_LESSONS = [
  {
    id: '1-1', title: '制御盤ツアー：機器の名前と役割',
    intro: `<p>制御盤の中には、電気を「受ける・分ける・守る・変える・制御する・動かす」機器が並んでいます。3D画面の機器を<b>クリック</b>すると解説が表示されます。</p>
<div class="figure flow"><div>受電<br><small>ELB</small></div><span>→</span><div>分岐・保護<br><small>CP・ヒューズ</small></div><span>→</span><div>変換<br><small>24V電源</small></div><span>→</span><div>制御<br><small>PLC・リレー</small></div><span>→</span><div>駆動<br><small>MC・インバータ</small></div><span>→</span><div>現場機器<br><small>モータ・電磁弁・センサ</small></div></div>
<p>マウス操作：<b>左ドラッグ</b>＝回転、<b>右ドラッグ</b>＝平行移動、<b>ホイール</b>＝拡大縮小。上のボタンで視点を切り替えられます。</p>
<p>電気の流れの順に見ていくと理解しやすいです。左下の一覧から選ぶこともできます。</p>`,
    tasks: [
      { t: '電源系（ELB・CP・24V電源）を3つ以上見る', check: (c) => ['elb', 'cp1', 'cp2', 'cp3', 'ps'].filter((k) => c.visited.has(k)).length >= 3 },
      { t: 'PLC（CPU・入力・出力ユニット）を見る', check: (c) => ['cpu', 'plcin', 'plcout'].every((k) => c.visited.has(k)) },
      { t: 'リレー・電磁接触器・サーマル・インバータを見る', check: (c) => ['cr1', 'mc', 'thr', 'inv'].every((k) => c.visited.has(k)) },
      { t: '現場機器（センサ・シリンダ・電磁弁・FRL）を見る', check: (c) => ['ph1', 'cyl', 'sol', 'frl'].every((k) => c.visited.has(k)) },
      { t: '操作ボックスで運転して、装置を動かしてみる', check: (c) => c.hw.state && c.hw.state.Yint.Y20 },
    ],
  },
  {
    id: '1-2', title: '電気の基礎：AC/DC・コモン・a接点/b接点',
    intro: `<h4>交流（AC）と直流（DC）</h4>
<ul><li><b>三相AC200V</b>：モータ・インバータなど「力」を使う<b>動力回路</b>。R・S・T の3本。触れると命に関わる</li>
<li><b>DC24V</b>：センサ・スイッチ・PLC入出力・リレー・電磁弁など<b>制御回路</b>。+24V と 0V（−）</li></ul>
<h4>a接点・b接点</h4>
<table class="tbl"><tr><th></th><th>ふだん（押していない）</th><th>押したとき</th><th>用途</th></tr>
<tr><td><b>a接点</b>（NO）</td><td>開（電気が流れない）</td><td>閉</td><td>運転PB・センサ</td></tr>
<tr><td><b>b接点</b>（NC）</td><td>閉（電気が流れる）</td><td>開</td><td>停止PB・非常停止</td></tr></table>
<p>停止・非常停止にb接点を使うのは、<b>断線したら止まる＝安全側（フェールセーフ）</b>にするためです。</p>
<h4>コモン（COM）とプラスコモン</h4>
<p>入力ユニットの複数の入力は、共通の線「COM」を使います。この盤の入力は<b>プラスコモン（シンク入力）</b>：COMに+24Vをつなぎ、スイッチやNPNセンサで入力端子を0Vにつなぐと入力ON。<br>→ テスターでは <b>COM〜X端子間が約24Vで入力ON</b>、X端子〜0V間は0V付近になります。</p>
<p class="note">💡 PNPセンサ／マイナスコモン（ソース入力）の盤もあります。<b>センサを交換するときはNPN/PNPを必ず合わせる</b>（違うと動きません）。</p>
<h4>リレーの役割</h4>
<p>小さな電気（DC24V・PLC出力）で、別の回路（大きな電流・AC200V）の接点を入り切りする部品。PLC出力の保護、電圧の違う回路の橋渡しに使います。</p>
<h4>安全の基本</h4>
<ul><li>盤内作業は原則<b>電源OFF・施錠・表示</b>（ロックアウト・タグアウト）</li><li>通電中の測定は<b>テスターの電圧レンジ</b>で、片手作業・絶縁手袋。抵抗（Ω）レンジは<b>必ず電源OFF</b></li>
<li>インバータは電源を切っても内部に電気が残る（充電ランプ消灯を確認）</li></ul>`,
    quiz: [
      { q: '非常停止ボタンに使う接点は？', opts: ['a接点', 'b接点', 'どちらでもよい'], a: 1, exp: '断線や接触不良が起きたとき「止まる」側に働くよう、b接点を使います。' },
      { q: 'センサ・PLC入出力・電磁弁の電源として一般的なのは？', opts: ['AC200V', 'DC24V', 'AC100V'], a: 1 },
      { q: 'プラスコモンの入力ユニットで、入力X3がONのとき電圧が約24Vになるのは？', opts: ['X3端子と0Vの間', 'COM端子とX3端子の間', 'COM端子と0Vの間のみ'], a: 1, exp: 'スイッチ（センサ）がONすると、X3端子が0V側に引かれるので、COM(+24V)〜X3間に24Vがかかります。' },
      { q: '抵抗（Ω）レンジでの測定は？', opts: ['通電したまま測ってよい', '必ず電源を切ってから', 'ACのときだけ電源を切る'], a: 1 },
    ],
  },
  {
    id: '1-3', title: 'テスター（マルチメータ）の使い方',
    intro: `<p>右下の<b>テスター</b>を使って測定してみましょう。上の「🔧テスター」ボタンを押すと、測定できる端子（金色の点）が表示されます。</p>
<ol><li>レンジを選ぶ（<b>DCV</b>＝直流電圧、<b>ACV</b>＝交流電圧、<b>Ω</b>＝抵抗）</li>
<li>端子の近くで<b>左クリック＝赤プローブ（＋）</b>、<b>右クリック＝黒プローブ（−/COM）</b>。マウスが少しずれていても、一番近い端子に吸い付きます（黄色く光る端子が対象）</li>
<li>入力ユニットなど端子が並んでいるところは、<kbd>←</kbd><kbd>→</kbd>キーで赤プローブを隣の端子へ移せます（<kbd>Shift</kbd>＋矢印で黒）。黒を「0V」「入力COM」に固定するボタンや、端子一覧からの選択もあります</li>
<li>表示を読む</li></ol>
<p>視点ボタン「盤全体」「PLC」「盤下部」を使うと端子をクリックしやすくなります。端子にマウスを乗せると名前が出ます。</p>
<p class="note">💡 直流は赤・黒を逆にするとマイナス表示になります。交流は向き関係なし。</p>`,
    tasks: [
      { t: '24V電源の出力（+V と −V）を DCV で測る → 約24V', check: (c) => c.measured.has('PS_P|PS_M') },
      { t: 'ELBの二次側 R-S 間を ACV で測る → 約200V', check: (c) => c.measured.has('ELB_R1|ELB_S1') || c.measured.has('ELB_S1|ELB_R1') },
      { t: 'ELBをOFFにして、中継リレーCR1のコイル（A1-A2）の抵抗を Ω で測る', check: (c) => c.measured.has('CR1_A1|CR1_A2') || c.measured.has('CR1_A2|CR1_A1') },
      { t: 'ELBをONに戻す', check: (c) => c.measured.size >= 3 && c.hw.elb },
    ],
  },
  {
    id: '1-4', title: 'センサの種類と選び方（近接・光電・シリンダスイッチ）', bench: 'prox',
    intro: `<p>中央の<b>センサ実習台</b>で、現場でよく使うセンサを動かしてみましょう。上のタブで切り替えます。</p>
<table class="tbl"><tr><th>種類</th><th>何を検出？</th><th>主な用途</th></tr>
<tr><td><b>近接センサ</b>（誘導形）</td><td>金属（非接触）</td><td>原点・位置確認、金属ワーク有無</td></tr>
<tr><td>近接センサ（静電容量形）</td><td>樹脂・液体なども</td><td>タンクの液面、樹脂ワーク</td></tr>
<tr><td><b>光電センサ</b></td><td>光を遮る・反射する物体</td><td>ワーク到着・通過・カウント</td></tr>
<tr><td>ファイバセンサ</td><td>小さい物（光ファイバで導光）</td><td>狭い場所、小物部品</td></tr>
<tr><td><b>シリンダスイッチ</b></td><td>ピストンの磁石</td><td>シリンダの前進端・後退端</td></tr>
<tr><td>リミットスイッチ</td><td>機械的に押される</td><td>ドア・ストロークエンド（確実・安全用途）</td></tr>
<tr><td>圧力スイッチ</td><td>エア・油の圧力</td><td>元圧低下の検出、吸着確認</td></tr></table>
<h4>配線の形式（交換時に必ず合わせる）</h4>
<ul><li><b>3線式</b>：茶(+24V)・青(0V)・黒(出力)。<b>NPN</b>＝ONで黒が0V側へ（プラスコモン入力用）、<b>PNP</b>＝ONで黒が+24V側へ（マイナスコモン入力用）</li>
<li><b>2線式</b>：茶・青の2本。配線は簡単だが、OFFでも<b>漏れ電流</b>が流れ、入力ユニットによっては誤ってONになることがある</li></ul>
<p class="note">💡 型式が同じでも「NO/NC」「L-ON/D-ON」「NPN/PNP」が違うと動きません。交換品は<b>型式の末尾まで</b>確認しましょう。</p>`,
    tasks: [
      { t: '近接センサ：金属を近づけて、動作表示灯（橙）を点ける', check: (c) => c.bench.on.has('prox') },
      { t: '近接センサ：「樹脂」を選んで、検出できないことを確認する', check: (c) => c.bench.prox.mat === 'resin' && c.bench.prox.dist < 2 },
      { t: '光電センサ：ワーク通過で出力が点くのを見る', check: (c) => c.bench.on.has('photo') },
      { t: '光電センサ：回帰反射形で「光沢のある金属」を試す（なぜ検出しにくい？）', check: (c) => c.bench.photo.type === 'retro' && c.bench.photo.work === 'metal' },
      { t: 'シリンダスイッチ：前進させてスイッチのLEDを点ける', check: (c) => c.bench.on.has('cyl') },
    ],
    quiz: [
      { q: 'アルミ製のワークを近接センサ（誘導形）で検出したい。注意点は？', opts: ['鉄と同じ距離で検出できる', '検出距離が鉄より大きく短くなる', 'アルミは一切検出できない'], a: 1, exp: '誘導形は鉄が基準。アルミ・銅は検出距離が3〜5割程度まで下がります（機種による）。' },
      { q: '透明なペットボトルを確実に検出したい。一番まずい選択は？', opts: ['透過形でしきい値を高めに調整', '透明体検出用の回帰反射形を使う', '拡散反射形をそのまま使う'], a: 2, exp: '透明体は光をほとんど反射しないので、拡散反射形は苦手です。' },
      { q: 'プラスコモン（シンク入力）の入力ユニットに付けるセンサは？', opts: ['NPN出力', 'PNP出力', 'どちらでもよい'], a: 0 },
      { q: '2線式センサで「OFFのはずなのに入力LEDがうっすら点く・ONのまま」。考えられる原因は？', opts: ['漏れ電流', '電源電圧が高すぎる', 'センサの寿命で検出距離が伸びた'], a: 0, exp: '2線式はOFF時も動作用に少し電流が流れます。入力ユニットのOFF電流仕様と合わないと誤ONします。' },
    ],
  },
  {
    id: '1-5', title: 'センサの調整実習（感度・位置合わせ）', bench: 'cyl',
    intro: `<p>センサは「付ければ動く」ではなく、<b>余裕を持って検出するように調整</b>して初めて安定します。ギリギリの調整は「ときどき止まる」トラブルの元です。</p>
<h4>課題</h4>
<ol><li><b>シリンダスイッチ</b>：前進端スイッチが<b>ずれて</b>います。前進端で点灯する範囲の<b>中央</b>に合わせましょう（LEDが点く位置と消える位置の中間）</li>
<li><b>近接センサ</b>：アルミのワークを<b>安定検出</b>できる距離にする（定格×材質係数×80%以内）</li>
<li><b>光電センサ（透過形）</b>：透明ボトルを安定検出（しきい値を「ワークあり」と「なし」の中間に）</li>
<li><b>光電センサ（拡散反射形）</b>：黒い樹脂を安定検出（背景は検出しない）</li></ol>
<p class="note">💡 アンプの緑の帯（しきい値±余裕）の外に、「ワークあり」「ワークなし」の両方の受光量が出ていれば安定です。</p>`,
    tasks: [
      { t: 'シリンダスイッチを前進端の動作範囲の中央に合わせる（±1.5mm）', check: (c) => c.bench.done.cyl },
      { t: '近接センサでアルミを安定検出する', check: (c) => c.bench.done.proxAl },
      { t: '光電センサで透明ボトルを安定検出する', check: (c) => c.bench.done.photoClear },
      { t: '拡散反射形で黒い樹脂を安定検出する', check: (c) => c.bench.done.photoBlack },
    ],
    quiz: [
      { q: 'シリンダスイッチを固定する位置として最も良いのは？', opts: ['LEDが点いた瞬間の位置', 'LEDが点灯する範囲の中央', 'LEDが消える直前の位置'], a: 1, exp: '範囲の端だと、振動・温度・ピストンの止まり位置のばらつきでON/OFFがばたつきます。' },
      { q: '光電センサのレンズが汚れて受光量が下がってきた。最初に誤動作しやすいのは？', opts: ['しきい値に余裕がある設定', 'しきい値ギリギリの設定', 'どちらも同じ'], a: 1 },
    ],
  },
];

for (const s of SCENARIOS) {
  CH1_LESSONS.push({
    id: s.id, title: 'トラブル演習：' + s.title, scenario: s,
    intro: `<div class="report"><b>📞 現場からの連絡</b><br>${s.report}</div>
<p>3D画面で機器の状態（LED・表示・レバー）を見て、テスターで測定し、原因を突き止めましょう。配線のつながりは「📐 図面・配線表」で確認できます。</p>
<details><summary>ヒントを見る</summary><ol>${s.hints.map((x) => `<li>${x}</li>`).join('')}</ol></details>`,
    quiz: [{ q: s.q, opts: s.opts, a: s.a, exp: s.exp, reveal: true, shuffle: true }],
  });
}

export function mountCh1(container, lessonId, nav, comp) {
  const hw = new Hardware();
  const ctx = { hw, visited: new Set(), measured: new Set() };
  const root = h('div', { class: 'ch1-root' });
  container.appendChild(root);

  // 左：レッスン
  const left = h('div', { class: 'ch1-left' });
  const lessonBox = h('div', { class: 'ed-lesson ch1-lesson' });
  const list = h('div', { class: 'ch1-list' });
  left.append(lessonBox, list);
  // 中央：3D
  const center = h('div', { class: 'ch1-center' });
  const view = h('div', { class: 'ch1-view' });
  center.appendChild(view);
  root.append(left, center);
  const bench = new SensorBench(center, { onExit: () => bench.hide() });
  ctx.bench = bench.state;

  // ツールバー
  const tb = h('div', { class: 'ch1-toolbar' });
  const vbtns = [];
  const vbtn = (label, v) => { const b = h('button', { class: 'vb', onclick: () => { p3.setView(v); vbtns.forEach((x) => x.classList.toggle('on', x === b)); } }, label); vbtns.push(b); return b; };
  const testerBtn = h('button', { class: 'btn small' }, '🔧 テスター');
  const elbBtn = h('button', { class: 'btn small' }, '');
  const syncElb = () => { elbBtn.textContent = hw.elb ? '⚡ ELB ON' : '⛔ ELB OFF'; elbBtn.title = hw.elb ? '電源投入中（クリックで遮断）' : '電源遮断中（クリックで投入）'; elbBtn.classList.toggle('danger', !hw.elb); };
  elbBtn.onclick = () => { hw.elb = !hw.elb; syncElb(); toast(hw.elb ? 'ELBを投入しました' : 'ELBを切りました。盤内の電源が遮断されます（一次側には電気が来ています！）', hw.elb ? 'info' : 'warn'); };
  syncElb();
  // 講習の5区分で色分け
  const legend = h('div', { class: 'area-legend hidden' }, ...PARTS.map((p) => h('a', { href: '#/seminar/' + p.id, title: '座学を開く：' + p.title }, h('i', { style: { background: p.color } }), `${p.body} ${p.area}`)));
  const areaBtn = h('button', { class: 'btn small', title: '講習（座学）の5つの区分で機器を色分けする' }, '🎨 講習の区分');
  areaBtn.onclick = () => { const on = areaBtn.classList.toggle('on'); legend.classList.toggle('hidden', !on); p3.showAreas(on ? PARTS.map((p) => ({ color: p.color, comps: p.comps.filter((x) => x !== 'duct') })) : null); };
  const liteBtn = h('button', { class: 'btn small', title: '影と解像度を落として動作を軽くする' }, '');
  const syncLite = () => { liteBtn.textContent = p3.lite ? '画質：軽量' : '画質：標準'; };
  liteBtn.onclick = () => { p3.setQuality(!p3.lite); syncLite(); };
  tb.append(h('div', { class: 'vb-group' }, vbtn('全体', 'all'), vbtn('盤全体', 'panel'), vbtn('PLC', 'plc'), vbtn('盤下部', 'lower'), vbtn('装置', 'field')), testerBtn, elbBtn,
    h('button', { class: 'btn small', onclick: () => openDrawings({ onProbe: (id, which) => { setTester(true); onTestPoint(id, which); } }) }, '📐 図面・配線表'),
    h('button', { class: 'btn small', onclick: () => bench.show() }, '🧪 センサ実習台'), areaBtn, liteBtn);
  vbtns[0].classList.add('on');
  center.appendChild(legend);
  center.appendChild(tb);

  // 情報カード
  const info = h('div', { class: 'ch1-info hidden' });
  center.appendChild(info);

  // テスター
  let probes = { red: null, black: null };
  let meterMode = 'DCV';
  const disp = h('div', { class: 'meter-disp' }, '----');
  const pinfo = h('div', { class: 'meter-probe' });
  const warn = h('div', { class: 'meter-warn' });
  const modeBtns = ['DCV', 'ACV', 'OHM'].map((m) => {
    const b = h('button', { class: 'meter-mode' }, m === 'OHM' ? 'Ω' : m);
    b.onclick = () => { meterMode = m; modeBtns.forEach((x) => x.classList.toggle('on', x === b)); doMeasure(); };
    return b;
  });
  modeBtns[0].classList.add('on');
  // 端子を一覧から選ぶ（マウスで当てにくいとき）
  const tpGroups = {};
  for (const [k, v] of Object.entries(TP)) {
    const g = v.label.startsWith('入力') || k === 'IN_COM' ? 'PLC 入力ユニット' : v.label.startsWith('出力') || k === 'OUT_COM' ? 'PLC 出力ユニット' : k.startsWith('TB_') ? '端子台 TB1' : k.startsWith('TB2_') ? '端子台 TB2（動力）' : k.startsWith('PLC_') ? 'PLC 電源ユニット' : k.startsWith('INV') ? 'インバータ' : '電源・保護・リレー';
    (tpGroups[g] = tpGroups[g] || []).push([k, v.label]);
  }
  const mkSel = (which) => {
    const e = h('select', { class: 'probe-sel ' + which }, h('option', { value: '' }, '（外す）'),
      ...Object.entries(tpGroups).map(([g, list]) => h('optgroup', { label: g }, ...list.map(([k, l]) => h('option', { value: k }, l)))));
    e.onchange = () => { probes[which] = e.value || null; doMeasure(); };
    return e;
  };
  const selR = mkSel('red'), selB = mkSel('black');
  const syncProbeSel = () => { selR.value = probes.red || ''; selB.value = probes.black || ''; };
  const quickB = (label, id) => h('button', { class: 'btn tiny', onclick: () => { probes.black = id; syncProbeSel(); doMeasure(); } }, label);
  const meter = h('div', { class: 'meter hidden' },
    h('div', { class: 'meter-head' }, 'デジタルテスター', h('button', { class: 'win-x', onclick: () => setTester(false) }, '×')),
    disp, h('div', { class: 'meter-modes' }, ...modeBtns), pinfo, warn,
    h('div', { class: 'probe-row' }, h('span', { class: 'pr red' }, '赤'), selR),
    h('div', { class: 'probe-row' }, h('span', { class: 'pr blk' }, '黒'), selB),
    h('div', { class: 'probe-quick' }, h('span', {}, '黒を固定：'), quickB('0V（TB1-2）', 'TB_2'), quickB('入力COM', 'IN_COM'), quickB('24V −V', 'PS_M')),
    h('div', { class: 'btn-row left' },
      h('button', { class: 'btn tiny', onclick: () => { probes = { red: probes.black, black: probes.red }; syncProbeSel(); doMeasure(); } }, '⇄ 赤黒入替'),
      h('button', { class: 'btn tiny', onclick: () => { probes = { red: null, black: null }; lastTp = null; syncProbeSel(); doMeasure(); } }, '外す')),
    h('div', { class: 'meter-help' }, '端子の近くで 左クリック＝赤／右クリック＝黒。← → で赤を隣の端子へ（Shift＋← →で黒）、X で入替。'));
  center.appendChild(meter);
  const setTester = (on) => { p3.testerMode = on; meter.classList.toggle('hidden', !on); testerBtn.classList.toggle('on', on); if (on && !probes.red) pinfo.innerHTML = '端子（金色の点）の近くで<b style="color:#d00">左クリック＝赤</b>、<b>右クリック＝黒</b>'; };
  testerBtn.onclick = () => setTester(!p3.testerMode);
  const doMeasure = () => {
    const lab = (k) => (k ? TP[k].label : '—');
    pinfo.innerHTML = `<span class="pr red">赤</span> ${lab(probes.red)}<br><span class="pr blk">黒</span> ${lab(probes.black)}`;
    warn.textContent = '';
    if (!probes.red || !probes.black) { disp.textContent = '----'; return; }
    const r = hw.measure(probes.red, probes.black, meterMode);
    disp.textContent = r.text;
    if (r.warn) warn.textContent = r.warn;
    const key = probes.red + '|' + probes.black;
    if ((key === 'PS_P|PS_M' && meterMode === 'DCV') || (/ELB_[RS]1\|ELB_[RS]1/.test(key) && meterMode === 'ACV') || (/CR1_A[12]\|CR1_A[12]/.test(key) && meterMode === 'OHM' && !hw.elb)) ctx.measured.add(key);
  };
  let lastTp = null;
  const onTestPoint = (id, which = 'red') => {
    lastTp = id;
    probes[which] = id;
    syncProbeSel();
    doMeasure();
  };
  // 同じ端子台・ユニットの隣の端子へ（矢印キー）
  const TP_IDS = Object.keys(TP);
  const groupOf = (id) => id.replace(/_[^_]*$/, '');
  const stepProbe = (which, dir) => {
    const cur = probes[which];
    if (!cur) return;
    const g = TP_IDS.filter((k) => groupOf(k) === groupOf(cur));
    const i = g.indexOf(cur) + dir;
    if (i < 0 || i >= g.length) return;
    probes[which] = g[i]; syncProbeSel(); doMeasure();
  };
  const onKey = (e) => {
    if (!p3.testerMode || /INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName || '')) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { stepProbe(e.shiftKey ? 'black' : 'red', 1); e.preventDefault(); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { stepProbe(e.shiftKey ? 'black' : 'red', -1); e.preventDefault(); }
    else if (e.key === 'x' || e.key === 'X') { probes = { red: probes.black, black: probes.red }; syncProbeSel(); doMeasure(); }
  };
  window.addEventListener('keydown', onKey);

  // 操作ボックス（HTML）
  const m = hw.m;
  const pb = (label, cls, key) => {
    const b = h('button', { class: 'pb ' + cls }, h('span', {}, label));
    const up = () => { m.btn[key] = false; b.classList.remove('pressed'); };
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); m.btn[key] = true; b.classList.add('pressed'); });
    b.addEventListener('pointerup', up); b.addEventListener('pointerleave', up);
    return b;
  };
  const lampR = h('div', { class: 'lamp green' }), lampA = h('div', { class: 'lamp red' });
  const es = h('button', { class: 'estop' }, '非常\n停止');
  es.onclick = () => { m.btn.estop = !m.btn.estop; es.classList.toggle('pressed', m.btn.estop); };
  const add = h('button', { class: 'btn tiny' }, 'ワーク投入');
  add.onclick = () => m.addWork();
  const ledStrip = h('div', { class: 'ch1-leds' });
  const op = h('div', { class: 'ch1-op' },
    h('button', { class: 'op-fold', title: '操作ボックスをたたむ／開く', onclick: (e) => { const c = op.classList.toggle('fold'); e.currentTarget.textContent = c ? '操作ボックス ▲' : '操作ボックス ▼'; } }, '操作ボックス ▼'),
    h('div', { class: 'op-panel' },
      h('div', { class: 'op-group' }, h('label', {}, '運転'), pb('運転', 'green', 'start')),
      h('div', { class: 'op-group' }, h('label', {}, '停止'), pb('停止', 'red', 'stop')),
      h('div', { class: 'op-group' }, h('label', {}, 'リセット'), pb('ﾘｾｯﾄ', 'blue', 'reset')),
      h('div', { class: 'op-group' }, h('label', {}, '非常停止'), es),
      h('div', { class: 'op-group' }, h('label', {}, '運転灯'), lampR),
      h('div', { class: 'op-group' }, h('label', {}, '異常灯'), lampA)),
    h('div', { class: 'op-row' }, add),
    h('div', { class: 'panel-title' }, 'PLC 入出力LED（拡大表示）'), ledStrip);
  center.appendChild(op);
  const ledEls = {};
  const mk = (names) => h('div', { class: 'led-line' }, ...names.map((n) => { const e = h('span', { class: 'io-led' }, n); ledEls[n] = e; return e; }));
  ledStrip.append(mk(['X0', 'X1', 'X2', 'X3', 'X4', 'X5', 'X6', 'X7', 'X8', 'X9', 'XA']), mk(['Y20', 'Y21', 'Y22', 'Y23', 'Y24', 'Y25']));

  // 3D
  const p3 = new Panel3D(view, hw, {
    onPick: (id) => showInfo(id),
    onTestPoint,
    lastProbe: () => lastTp,
    probeState: (id) => (probes.red === id ? 'red' : probes.black === id ? 'black' : null),
  });
  syncLite();
  hw.onEvent = (e) => { if (e === 'cp2retrip') toast('⚡ CP2を投入したが、<b>すぐにトリップ</b>しました！短絡の原因が残っています。', 'err', 5000); };

  // 情報カードと機器操作
  function showInfo(id) {
    const c = COMPONENTS[id];
    if (!c) return;
    ctx.visited.add(id);
    info.classList.remove('hidden');
    info.innerHTML = '';
    const acts = h('div', { class: 'btn-row left' });
    const act = (label, fn) => acts.appendChild(h('button', { class: 'btn small', onclick: () => { const msg = fn(); if (msg) toast(msg, 'info', 5000); showInfo(id); } }, label));
    if (id === 'elb') { act(hw.elb ? 'OFFにする' : 'ONにする', () => { hw.elb = !hw.elb; syncElb(); }); }
    if (id === 'cp1' || id === 'cp2' || id === 'cp3') {
      act(hw[id] ? 'OFFにする' : 'ONにする（リセット）', () => { hw[id] = !hw[id]; if (id === 'cp2' && hw[id] && hw.faults.sensorShort) { hw.cp2 = false; return '⚡ 投入した瞬間にトリップしました！（短絡が残っている）'; } return null; });
    }
    if (id === 'cpu') { act('RUNにする', () => { hw.plcSwitch = 'RUN'; return 'CPUをRUNにしました'; }); act('STOPにする', () => { hw.plcSwitch = 'STOP'; return 'CPUをSTOPにしました（出力はすべてOFF）'; }); }
    if (id === 'thr') act('リセットボタンを押す', () => hw.resetThr());
    if (id === 'inv') act('STOP/RESETキーを押す', () => hw.resetInverter());
    if (id === 'frl') act(hw.valveOpen ? '供給バルブを閉じる' : '供給バルブを開ける', () => { hw.valveOpen = !hw.valveOpen; return hw.valveOpen ? 'バルブを開けました' : 'バルブを閉じました'; });
    const st = statusText(id);
    const sem = partOfComp(id);
    info.append(...[
      h('div', { class: 'info-head' }, h('span', { class: 'cat' }, c.cat), h('b', {}, c.name), h('button', { class: 'win-x', onclick: () => info.classList.add('hidden') }, '×')),
      st ? h('div', { class: 'info-state' }, '現在の状態：' + st) : null,
      h('div', { class: 'info-role', html: c.role }),
      h('div', { class: 'info-sec' }, '👀 見るポイント'), h('ul', {}, ...c.points.map((p) => h('li', { html: p }))),
      h('div', { class: 'info-sec' }, '⚠ よくあるトラブル'), h('ul', {}, ...c.troubles.map((p) => h('li', { html: p }))),
      c.tip ? h('div', { class: 'note', html: '💡 ' + c.tip }) : null,
      c.how ? h('details', { class: 'info-more' }, h('summary', {}, '⚙ 仕組み'), h('div', { html: c.how })) : null,
      c.spec ? h('details', { class: 'info-more' }, h('summary', {}, '📋 仕様の見方・選定のポイント'), h('ul', {}, ...c.spec.map((p) => h('li', { html: p })))) : null,
      c.inspect ? h('details', { class: 'info-more' }, h('summary', {}, '🔧 点検・交換の注意'), h('ul', {}, ...c.inspect.map((p) => h('li', { html: p })))) : null,
      sem ? h('details', { class: 'info-more sem', open: true }, h('summary', {}, h('i', { style: { background: sem.part.color } }), `講習の要点（${sem.part.id}）`),
        ...sem.topics.map((t) => h('div', {}, h('b', {}, t.t), h('ul', {}, ...t.pts.map((x) => h('li', { html: x }))), t.check ? h('div', { class: 'sem-ck', html: '📐 図面：' + t.check }) : null, t.field ? h('div', { class: 'sem-fd', html: '🔧 現場：' + t.field }) : null)),
        h('a', { href: '#/seminar/' + sem.part.id }, '座学ページを開く →')) : null,
      ['ph1', 'ph2', 'cyl'].includes(id) ? h('button', { class: 'btn small', onclick: () => bench.show(id === 'cyl' ? 'cyl' : 'photo') }, '🧪 センサ実習台で試す') : null,
      acts.children.length ? acts : null,
      h('button', { class: 'link', onclick: () => p3.focusComp(id) }, '🔍 この機器にズーム')].filter(Boolean));
  }
  function statusText(id) {
    const s = hw.state; if (!s) return '';
    switch (id) {
      case 'elb': return hw.elb ? 'ON' : 'OFF';
      case 'cp1': case 'cp2': case 'cp3': return hw[id] ? 'ON' : 'OFF / トリップ';
      case 'cpu': return s.plcRun ? 'RUN（実行中）' : s.plcPower ? 'STOP' : '電源なし';
      case 'thr': return hw.thrTrip ? 'トリップ中' : '正常';
      case 'inv': return hw.invAlarm ? `アラーム ${hw.invCode}` : s.invRun ? '運転中 60Hz' : s.invPower ? '停止中' : '電源なし';
      case 'frl': return `圧力 ${s.air} MPa（バルブ${hw.valveOpen ? '開' : '閉'}）`;
      case 'cr1': return `LED ${s.cr1Led ? '点灯' : '消灯'} / 接点 ${s.cr1 ? '閉' : '開'}`;
      case 'ps': return s.dc ? 'DC ON（24V出力中）' : '出力なし';
      default: return '';
    }
  }

  // レッスン切替
  let panelCtl = null;
  let fixBtn = null;
  const loadLesson = (id) => {
    const L = CH1_LESSONS.find((l) => l.id === id) || CH1_LESSONS[0];
    hw.reset(L.scenario ? L.scenario.faults : {});
    syncElb();
    ctx.visited.clear(); ctx.measured.clear();
    probes = { red: null, black: null }; lastTp = null; syncProbeSel(); doMeasure();
    info.classList.add('hidden');
    es.classList.remove('pressed');
    panelCtl && panelCtl.stop();
    const idx = CH1_LESSONS.indexOf(L);
    const next = CH1_LESSONS[idx + 1] ? () => nav('#/ch1/' + CH1_LESSONS[idx + 1].id) : () => nav('#/lesson/2-1');
    panelCtl = mountLessonPanel(lessonBox, L, ctx, { next, chapterTitle: '第1章 制御盤の中身とトラブル' });
    if (L.scenario) {
      fixBtn = h('button', { class: 'btn', onclick: () => { const msg = L.scenario.fix(hw); toast('🔧 ' + msg, 'ok', 7000); fixBtn.disabled = true; } }, '🔧 修理する（原因を取り除く）');
      const wrap = h('div', { class: 'fix-box' }, h('p', { class: 'note' }, '原因が分かったら、修理して復旧させましょう（クイズ正解後に推奨）。'), fixBtn, h('button', { class: 'btn small', onclick: () => loadLesson(L.id) }, '↺ 最初からやり直す'));
      lessonBox.querySelector('.ls-body').appendChild(wrap);
      if (L.scenario.faults.invOC || L.scenario.faults.thrOver) toast('運転ボタンを押して、しばらく様子を見てみましょう', 'info');
    }
    renderList(L.id);
    if (id === '1-3') setTester(true);
    bench.reset();
    if (L.bench) bench.show(L.bench); else bench.hide();
  };
  function renderList(cur) {
    list.innerHTML = '';
    list.appendChild(h('div', { class: 'list-title' }, '第1章 レッスン'));
    for (const L of CH1_LESSONS) {
      list.appendChild(h('a', { class: 'list-item' + (L.id === cur ? ' cur' : '') + (progress.done(L.id) ? ' done' : ''), href: '#/ch1/' + L.id }, (progress.done(L.id) ? '✔ ' : '') + L.id + ' ' + L.title));
    }
    list.appendChild(h('div', { class: 'list-title' }, '機器一覧（クリックで解説）'));
    const comps = h('div', { class: 'comp-chips' });
    for (const k of TOUR_ORDER) comps.appendChild(h('button', { class: 'chip' + (ctx.visited.has(k) ? ' seen' : ''), onclick: () => { showInfo(k); p3.highlight(k); p3.focusComp(k); } }, SHORT[k]));
    list.appendChild(comps);
  }
  loadLesson(lessonId || '1-1');
  if (comp && COMPONENTS[comp]) setTimeout(() => { showInfo(comp); p3.highlight(comp); p3.focusComp(comp); }, 350);

  // ループ
  let last = performance.now(), acc = 0, raf, frame = 0;
  const loop = (now) => {
    const dt = Math.min(100, now - last); last = now; acc += dt;
    while (acc >= 10) { hw.step(10); acc -= 10; }
    if (!hw.state) hw.state = hw.calc();
    bench.update(dt);
    if (!bench.visible) { p3.update(); p3.render(); }
    const s = hw.state;
    lampR.classList.toggle('on', s.lampRun); lampA.classList.toggle('on', s.lampAlarm);
    for (const k in ledEls) ledEls[k].classList.toggle('on', k[0] === 'X' ? !!s.X[k] : !!s.Yint[k]);
    frame++;
    if (probes.red && probes.black && frame % 15 === 0) doMeasure();
    if (frame % 30 === 0) { list.querySelectorAll('.chip').forEach((c, i) => c.classList.toggle('seen', ctx.visited.has(TOUR_ORDER[i]))); }
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);

  return {
    destroy() { window.removeEventListener('keydown', onKey); cancelAnimationFrame(raf); panelCtl && panelCtl.stop(); p3.dispose(); bench.dispose(); root.remove(); },
    loadLesson,
  };
}
