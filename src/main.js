// エントリポイント：ルーティング・ホーム画面
import { h, progress, toast, confirmBox } from './ui.js';
import { LadderEditor } from './editor/editor.js';
import { EDITOR_LESSONS, runLessonSpec } from './lessons/editorLessons.js';
import { mountLessonPanel } from './lessons/lessonPanel.js';
import { CH1_LESSONS, mountCh1 } from './ch1/ch1page.js';
import { mountSeminar, SEMINAR_LESSONS, bodyMap } from './seminar/page.js';
import { mountEstimate } from './estimate/estimate.js';

const CHAPTERS = [
  { ch: 0, title: '座学：制御盤の5つのエリア', sub: '講習「PLC・制御盤入門セミナー 第1回」の要点。図面・仕様書のチェックと、止まったときの切り分けの土台を作る', icon: '🎓', lessons: SEMINAR_LESSONS, link: (id) => '#/seminar/' + id },
  { ch: 1, title: '制御盤の中身とトラブル', sub: '電源・PLC・リレー・インバータ・センサ…3Dの制御盤と装置で、機器の役割とテスターの使い方、よくある故障を学ぶ', icon: '🗄️', lessons: CH1_LESSONS.map((l) => [l.id, l.title]), link: (id) => '#/ch1/' + id },
  { ch: 2, title: 'PLCとの接続とプログラム書込', sub: 'USB/Ethernet接続、変換、PLC書込、RUN/STOP、照合と読出', icon: '🔌' },
  { ch: 3, title: 'モニタの見方', sub: '回路モニタ、タイマの現在値、デバイス一括モニタ、現在値変更', icon: '👁️' },
  { ch: 4, title: '基本ラダーの組み方', sub: 'a/b接点、自己保持、インターロック、タイマ、カウンタ、SET/RST・データ', icon: '🪜' },
  { ch: 5, title: 'デバッグと設備トラブル対応', sub: 'モニタで原因を追う、ハードとソフトの切り分け、バグ修正、デバイス検索', icon: '🔍' },
  { ch: 6, title: '実践課題', sub: '模擬装置の自動運転サイクルと異常処理をゼロから作る', icon: '🏭' },
  { ch: 7, title: 'ソフト費用の見積もり', sub: '規模の見方、見積の内訳と相場観、計算ツール、メーカー見積の妥当性チェック、制御盤の見積', icon: '💴', lessons: [['7-1', '規模の見方'], ['7-2', '見積の内訳と相場観'], ['7-3', '見積もり計算ツール'], ['7-4', '演習：この見積は妥当？'], ['7-5', '制御盤の見積（設計・製作）']], link: (id) => '#/estimate/' + id },
];
for (const c of CHAPTERS) if (!c.lessons) { c.lessons = EDITOR_LESSONS.filter((l) => l.ch === c.ch).map((l) => [l.id, l.title]); c.link = (id) => '#/lesson/' + id; }

// 学ぶ順番（座学 → 実物を触る → ラダー → 現場対応 → 見積）
const STAGES = [
  { n: 1, t: '知る・触る', d: '講習の要点をつかみ、3Dの制御盤で実物を確かめる', chs: [0, 1] },
  { n: 2, t: 'つなぐ・読む・組む', d: 'PLCに接続し、モニタとラダーを使えるようになる', chs: [2, 3, 4] },
  { n: 3, t: '現場で使う', d: '止まった設備の原因を追う。メーカーの見積・仕様を判断する', chs: [5, 6, 7] },
];

const app = document.getElementById('app');
let current = null;

function header() {
  return h('header', { class: 'top' },
    h('a', { href: '#/', class: 'brand' }, h('span', { class: 'logo' }, '⚙'), ' PLCトレーニング・シミュレーター'),
    h('nav', {},
      h('a', { href: '#/' }, 'カリキュラム'),
      h('a', { href: '#/seminar/S-1' }, '座学'),
      h('a', { href: '#/ch1/1-1' }, '3D制御盤'),
      h('a', { href: '#/editor' }, 'ラダーエディタ（自由演習）'),
      h('a', { href: '#/estimate/7-3' }, '見積ツール')));
}

function home() {
  const p = progress.get();
  const all = CHAPTERS.flatMap((c) => c.lessons.map(([id]) => id));
  const done = all.filter((id) => p[id]).length;
  const nextId = all.find((id) => !p[id]);
  const nextCh = nextId && CHAPTERS.find((c) => c.lessons.some(([id]) => id === nextId));
  const el = h('div', { class: 'home' },
    h('section', { class: 'hero' },
      h('div', {},
        h('h1', {}, 'PLCを「現場で使える」ようになる'),
        h('p', {}, '制御盤のハードウェアから、PLCとの接続・書込・モニタ、ラダーの組み方、トラブル対応、そしてソフト費用の見積もりまで。生産技術者のための段階的なトレーニングです。'),
        h('div', { class: 'hero-btns' },
          nextId ? h('a', { class: 'btn primary big', href: nextCh.link(nextId) }, done ? `続きから（${nextId}）` : '座学からはじめる') : h('span', { class: 'badge ok' }, '全レッスン修了！'),
          h('a', { class: 'btn big', href: '#/editor' }, 'ラダーエディタを開く'))),
      h('div', { class: 'progress-ring' }, h('div', { class: 'pr-num' }, `${done}/${all.length}`), h('div', {}, 'レッスン修了'),
        h('div', { class: 'pr-bar' }, h('div', { style: { width: (done / all.length * 100) + '%' } })))),
    h('section', { class: 'path-sec' }, h('h2', {}, '制御盤の5つのエリア'), bodyMap()),
    ...STAGES.map((st) => h('section', { class: 'stage' },
      h('div', { class: 'stage-h' }, h('span', { class: 'stage-n' }, st.n), h('div', {}, h('b', {}, st.t), h('small', {}, st.d))),
      h('div', { class: 'chapters' }, ...st.chs.map((no) => {
        const c = CHAPTERS.find((x) => x.ch === no);
        const cd = c.lessons.filter(([id]) => p[id]).length;
        const li = ([id, t]) => h('li', { class: p[id] ? 'done' : '' }, h('a', { href: c.link(id) }, h('span', { class: 'lid' }, id), t));
        // 第1章は数が多いので「実習」と「トラブル演習」に分ける
        const groups = no === 1 ? [['基礎と実習', c.lessons.filter(([, t]) => !/トラブル/.test(t))], ['トラブル演習', c.lessons.filter(([, t]) => /トラブル/.test(t)).map(([id, t]) => [id, t.replace(/^トラブル演習：/, '')])]] : [[null, c.lessons]];
        return h('div', { class: 'ch-card' + (cd === c.lessons.length ? ' complete' : '') + (no === 1 ? ' wide' : '') },
          h('div', { class: 'ch-head' }, h('span', { class: 'ch-icon' }, c.icon), h('div', {}, h('div', { class: 'ch-no' }, c.ch ? `第${c.ch}章` : '講習'), h('div', { class: 'ch-title' }, c.title)), h('span', { class: 'ch-count' }, `${cd}/${c.lessons.length}`)),
          h('p', { class: 'ch-sub' }, c.sub),
          h('div', { class: 'ch-groups' }, ...groups.map(([g, ls]) => h('div', {}, g ? h('div', { class: 'ch-g' }, g) : null, h('ul', { class: 'ch-lessons' }, ...ls.map(li))))));
      })))),
    h('section', { class: 'howto' },
      h('h2', {}, 'このシミュレーターについて'),
      h('ul', {},
        h('li', {}, '学習の進み具合はこのPC（ブラウザ）に保存されます。'),
        h('li', {}, 'ラダーエディタはGX Worksに近いキー操作（F5 a接点 / F6 b接点 / F7 コイル / F4 変換 / F3 モニタ）で操作できます。デバイス表記は三菱系（X/Yは16進）です。'),
        h('li', {}, '模擬装置・制御盤はトレーニング用の架空の設備です。実際の機器の仕様・手順は、各メーカーの取扱説明書と社内ルールに従ってください。'),
        h('li', {}, h('a', { href: '#', onclick: async (e) => { e.preventDefault(); if (await confirmBox('進捗リセット', '学習の進捗をすべて消去しますか？') === 0) { progress.clear(); render(); } } }, '学習進捗をリセット')))));
  return el;
}

function editorLesson(id) {
  const L = EDITOR_LESSONS.find((l) => l.id === id);
  if (!L) return null;
  const wrap = h('div', { class: 'page-editor' });
  app.appendChild(wrap);
  const ed = new LadderEditor(wrap, { saveKey: 'lesson.' + id });
  L.setup && L.setup(ed);
  // 演習で作るレッスンは、作りかけのプログラムを復元する
  if (L.spec || L.machineTest) {
    try { const saved = JSON.parse(localStorage.getItem('plctrain.lesson.' + id + '.work') || 'null'); if (saved && L.id !== '5-5') ed.loadProgram(saved); } catch { /* なし */ }
    const t = setInterval(() => { if (ed.destroyed) return clearInterval(t); try { localStorage.setItem('plctrain.lesson.' + id + '.work', JSON.stringify(ed.prog)); localStorage.setItem('plctrain.lesson.' + id, JSON.stringify(ed.prog)); } catch { /* 保存不可 */ } }, 2000);
  }
  ed.events.clear();
  const idx = EDITOR_LESSONS.indexOf(L);
  const nx = EDITOR_LESSONS[idx + 1];
  const chTitle = CHAPTERS.find((c) => c.ch === L.ch);
  const runTest = L.spec || L.machineTest ? () => (L.machineTest ? L.machineTest(ed.prog) : runLessonSpec(L, ed.prog)) : null;
  const ctl = mountLessonPanel(ed.lessonPane, L, ed, {
    runTest, chapterTitle: `第${L.ch}章 ${chTitle.title}`,
    next: () => { location.hash = nx ? '#/lesson/' + nx.id : '#/estimate/7-1'; },
  });
  const nav = h('div', { class: 'ls-nav' },
    idx > 0 ? h('a', { href: '#/lesson/' + EDITOR_LESSONS[idx - 1].id }, '◀ 前') : h('a', { href: '#/ch1/' + CH1_LESSONS[CH1_LESSONS.length - 1].id }, '◀ 第1章'),
    h('a', { href: '#/' }, 'カリキュラム'),
    h('a', { href: '#', onclick: (e) => { e.preventDefault(); try { localStorage.removeItem('plctrain.lesson.' + id + '.work'); } catch { /* 保存不可 */ } render(); } }, '↺ やり直す'),
    nx ? h('a', { href: '#/lesson/' + nx.id }, '次 ▶') : h('a', { href: '#/estimate/7-1' }, '第7章 ▶'));
  ed.lessonPane.prepend(nav);
  return { destroy() { ctl.stop(); ed.destroy(); wrap.remove(); } };
}

function freeEditor() {
  const wrap = h('div', { class: 'page-editor' });
  app.appendChild(wrap);
  const ed = new LadderEditor(wrap, { saveKey: 'editor.free' });
  const o = ed.online;
  o.cable.usb = true; o.conn.tested = true; o.switchPos = 'RUN';
  ed.lessonPane.classList.remove('hidden');
  ed.lessonPane.append(h('div', { class: 'ls-head' }, h('div', { class: 'ls-title' }, '自由演習モード')),
    h('div', { class: 'ls-body', html: `<p>自由にラダーを作って、模擬装置を動かしてみましょう。</p>
<ol><li>ラダーを入力（F5/F6/F7…）</li><li><kbd>F4</kbd> 変換</li><li>オンライン → PLC書込</li><li><kbd>F3</kbd> モニタ</li></ol>
<p>右の「講師モード」から故障を仕込んで、トラブル対応の練習もできます。</p>
<h4>入出力割付</h4>
<table class="tbl io-tbl"><tr><td>X0</td><td>運転PB</td><td>Y20</td><td>コンベア</td></tr><tr><td>X1</td><td>停止PB(b)</td><td>Y21</td><td>シリンダ前進</td></tr>
<tr><td>X2</td><td>非常停止(b)</td><td>Y22</td><td>運転灯</td></tr><tr><td>X3</td><td>到着センサ</td><td>Y23</td><td>異常灯</td></tr><tr><td>X4</td><td>前進端</td><td>Y24</td><td>ポンプ</td></tr>
<tr><td>X5</td><td>後退端</td><td>Y25</td><td>ブザー</td></tr><tr><td>X6</td><td>INV異常</td><td></td><td></td></tr><tr><td>X7</td><td>ポンプ過負荷</td><td></td><td></td></tr>
<tr><td>X8</td><td>自動/手動</td><td></td><td></td></tr><tr><td>X9</td><td>リセットPB</td><td></td><td></td></tr><tr><td>XA</td><td>投入センサ</td><td></td><td></td></tr></table>
<p class="note">接続先はUSBで設定済み、PLCはRUN状態から始まります。</p>` }));
  return { destroy() { ed.destroy(); wrap.remove(); } };
}

function render() {
  if (current) { current.destroy(); current = null; }
  document.querySelectorAll('.win, .modal-bg, .in-box').forEach((w) => w.remove());
  app.innerHTML = '';
  const hash = location.hash || '#/';
  const parts = hash.slice(2).split('/');
  document.body.className = '';
  app.appendChild(header());
  if (parts[0] === 'ch1') {
    document.body.className = 'full';
    const wrap = h('div', { class: 'page-full' }); app.appendChild(wrap);
    current = mountCh1(wrap, parts[1], (hs) => { location.hash = hs; }, parts[2]);
  } else if (parts[0] === 'lesson') {
    document.body.className = 'full';
    current = editorLesson(parts[1]);
    if (!current) { location.hash = '#/'; }
  } else if (parts[0] === 'editor') {
    document.body.className = 'full';
    current = freeEditor();
  } else if (parts[0] === 'seminar') {
    const wrap = h('div', { class: 'page-doc' }); app.appendChild(wrap);
    current = mountSeminar(wrap, parts[1] || 'S-1');
  } else if (parts[0] === 'estimate') {
    const wrap = h('div', { class: 'page-doc' }); app.appendChild(wrap);
    current = mountEstimate(wrap, parts[1]);
  } else {
    app.appendChild(home());
  }
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
window.addEventListener('error', (e) => toast('エラー: ' + e.message, 'err'));
