// 座学（講習）ページ：5パートの要点 → 3D・実習への橋渡し、図面・仕様書レビュー演習
import { h, progress, toast } from '../ui.js';
import { buildQuiz } from '../lessons/lessonPanel.js';
import { SHORT } from '../ch1/components.js';
import { PARTS, REVIEW } from './data.js';

export const SEMINAR_LESSONS = [...PARTS.map((p) => [p.id, p.title]), ['S-6', '演習：図面・仕様書レビュー']];

const doneBox = (id, nextHref, nextLabel) => {
  const first = progress.mark(id);
  if (first) toast(`${id} 修了！`, 'ok');
  return h('div', { class: 'ls-done' }, '🎉 修了！', h('a', { class: 'btn primary', href: nextHref }, nextLabel));
};

// 5区分の人体マップ（帯）
export function bodyMap(cur) {
  const p = progress.get();
  return h('div', { class: 'bodymap' }, ...PARTS.map((x) => h('a', { class: 'bm' + (x.id === cur ? ' cur' : ''), href: '#/seminar/' + x.id, style: { borderTopColor: x.color } },
    h('span', { class: 'bm-ic' }, x.body), h('b', {}, x.area), h('small', {}, x.role), p[x.id] ? h('span', { class: 'bm-ok' }, '✔') : null)));
}

function partPage(P) {
  const idx = PARTS.indexOf(P), next = PARTS[idx + 1];
  const p = progress.get();
  const fin = h('div', {});
  const quiz = buildQuiz(P.quiz.map((q) => ({ ...q, shuffle: true })), () => {
    fin.innerHTML = ''; fin.appendChild(doneBox(P.id, next ? '#/seminar/' + next.id : '#/seminar/S-6', next ? `次：${next.title} ▶` : '図面・仕様書レビュー演習へ ▶'));
  });
  return h('div', { class: 'sem' },
    h('div', { class: 'sem-hero', style: { borderLeftColor: P.color } },
      h('div', {}, h('div', { class: 'note' }, `講習 第1回・パート${idx + 1}　制御盤の「${P.role}」`), h('h2', {}, `${P.id}　${P.title}`), h('p', { html: P.lead })),
      h('a', { class: 'btn primary', href: P.video, target: '_blank', rel: 'noopener', title: 'GitHubの動画ファイルを開きます' }, `▶ 解説動画（約${P.min}分）`)),
    h('div', { class: 'sem-grid' }, ...P.topics.map((t) => h('section', { class: 'sem-card' },
      h('h3', {}, t.t),
      h('ul', {}, ...t.pts.map((x) => h('li', { html: x }))),
      t.check ? h('div', { class: 'sem-ck' }, h('b', {}, '📐 図面・仕様書で見る'), h('div', { html: t.check })) : null,
      t.field ? h('div', { class: 'sem-fd' }, h('b', {}, '🔧 現場で切り分ける'), h('div', { html: t.field })) : null,
      t.comps.length ? h('div', { class: 'sem-3d' }, h('span', {}, '3Dで見る：'), ...t.comps.map((c) => h('a', { class: 'chip', href: `#/ch1/1-1/${c}` }, SHORT[c]))) : null))),
    h('section', { class: 'sem-go' }, h('h3', {}, '🛠 学んだら、手を動かす'), h('div', { class: 'sem-links' }, ...P.go.map(([l, u]) => {
      const id = l.split(' ')[0];
      return h('a', { class: 'btn' + (p[id] ? ' done' : ''), href: u }, (p[id] ? '✔ ' : '') + l);
    }))),
    h('section', { class: 'sem-quiz' }, h('h3', {}, '❓ 確認クイズ（全問正解で修了）'), quiz, fin));
}

function reviewPage() {
  const ans = REVIEW.map(() => null);
  const score = h('div', { class: 'rv-score' }), fin = h('div', {});
  const upd = () => {
    const n = ans.filter((x) => x !== null).length, ok = ans.filter(Boolean).length;
    score.textContent = `判定 ${n}/${REVIEW.length}　正解 ${ok}`;
    fin.innerHTML = '';
    if (n < REVIEW.length) return;
    if (ok >= 13) fin.appendChild(doneBox('S-6', '#/ch1/1-1', '第1章 3D制御盤へ ▶'));
    else fin.appendChild(h('div', { class: 'err-box' }, `正解 ${ok}問。13問以上で修了です。`, h('button', { class: 'btn small', onclick: () => { ans.fill(null); rows.replaceChildren(...build()); upd(); } }, 'もう一度')));
  };
  const build = () => REVIEW.map((r, i) => {
    const part = PARTS.find((x) => x.id === r.p);
    const out = h('div', { class: 'rv-out' });
    const btns = [[false, '問題なし'], [true, '要指摘']].map(([v, l]) => h('button', { class: 'btn small', onclick: () => {
      if (ans[i] !== null) return;
      ans[i] = v === r.a;
      btns.forEach((b, k) => { b.disabled = true; if ((k === 1) === r.a) b.classList.add('rv-right'); });
      out.className = 'rv-out ' + (ans[i] ? 'ok' : 'ng');
      out.append((ans[i] ? '⭕ ' : `❌ 正解は「${r.a ? '要指摘' : '問題なし'}」。`) + r.exp + ' ', h('a', { href: '#/seminar/' + r.p }, `（${r.p}）`));
      upd();
    } }, l));
    return h('tr', {}, h('td', {}, h('i', { class: 'dot', style: { background: part.color } }), part.area), h('td', {}, h('b', {}, r.item)), h('td', {}, r.spec, out), h('td', { class: 'rv-btn' }, ...btns));
  });
  const rows = h('tbody', {}, ...build());
  upd();
  return h('div', { class: 'sem' },
    h('div', { class: 'sem-hero', style: { borderLeftColor: '#14273d' } }, h('div', {}, h('div', { class: 'note' }, '講習のゴール：図面・仕様書を設計段階でチェックできる'), h('h2', {}, 'S-6　演習：図面・仕様書レビュー'),
      h('p', {}, '外注先から届いた仕様（架空）です。1行ずつ、そのまま承認してよいか、指摘すべきかを判定してください。13問以上の正解で修了です。'))),
    h('table', { class: 'tbl rv' }, h('thead', {}, h('tr', {}, h('th', {}, '区分'), h('th', {}, '項目'), h('th', {}, '図面・仕様書の記載'), h('th', {}, '判定'))), rows), score, fin);
}

export function mountSeminar(container, id) {
  const P = PARTS.find((x) => x.id === id);
  const root = h('div', {}, bodyMap(id), h('div', { class: 'sem-sub' }, h('a', { href: '#/' }, '← カリキュラム'), h('a', { class: id === 'S-6' ? 'cur' : '', href: '#/seminar/S-6' }, '📐 S-6 図面・仕様書レビュー演習')), id === 'S-6' ? reviewPage() : partPage(P || PARTS[0]));
  container.appendChild(root);
  return { destroy() { root.remove(); } };
}
