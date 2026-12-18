// レッスンパネル（タスク・クイズ・自動判定）。エディタ用と3D用で共通に使う。
import { h, progress, toast } from '../ui.js';

export function buildQuiz(quiz, onAllCorrect) {
  const box = h('div', { class: 'quiz' });
  const state = quiz.map(() => false);
  quiz.forEach((q0, qi) => {
    // shuffle: 選択肢の順番を毎回入れ替える（正解の位置で答えが読めないように）
    let q = q0;
    if (q0.shuffle) {
      const idx = q0.opts.map((_, i) => i);
      for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
      q = { ...q0, opts: idx.map((i) => q0.opts[i]), a: idx.indexOf(q0.a) };
    }
    const exp = h('div', { class: 'quiz-exp hidden' });
    const opts = h('div', { class: 'quiz-opts' + (q.reveal ? ' hidden' : '') });
    q.opts.forEach((o, oi) => {
      const b = h('button', { class: 'quiz-opt' }, o);
      b.onclick = () => {
        if (state[qi]) return;
        if (oi === q.a) {
          b.classList.add('correct'); state[qi] = true;
          exp.innerHTML = '⭕ 正解！ ' + (q.exp || ''); exp.className = 'quiz-exp ok';
          if (state.every(Boolean)) onAllCorrect && onAllCorrect();
        } else {
          b.classList.add('wrong');
          exp.innerHTML = '❌ もう一度考えてみましょう' + (q.hint ? '：' + q.hint : ''); exp.className = 'quiz-exp ng';
        }
      };
      opts.appendChild(b);
    });
    let gate = null;
    if (q.reveal) {
      // 調査が終わるまで選択肢を見せない。先に自分の考えを書いてから選ぶ
      const memo = h('textarea', { class: 'quiz-memo', rows: 2, placeholder: '調べて分かったこと・原因の見立てをメモ（任意）' });
      memo.addEventListener('keydown', (e) => e.stopPropagation());
      const btn = h('button', { class: 'btn small primary' }, '🔍 調査が終わった → 選択肢を表示して回答する');
      btn.onclick = () => { opts.classList.remove('hidden'); gate.classList.add('done'); btn.remove(); memo.readOnly = true; };
      gate = h('div', { class: 'quiz-gate' }, h('div', { class: 'note' }, '選択肢は、測定して原因の見当がついてから表示しましょう。'), memo, btn);
    }
    box.appendChild(h('div', { class: 'quiz-q' }, h('div', { class: 'q' }, `Q${qi + 1}. ${q.q}`), gate, opts, exp));
  });
  box.isDone = () => state.every(Boolean);
  return box;
}

export function buildQuizInput(items, onAllCorrect) {
  const box = h('div', { class: 'quiz' });
  const state = items.map(() => false);
  items.forEach((q, i) => {
    const inp = h('input', { class: 'dev-in' });
    const exp = h('div', { class: 'quiz-exp hidden' });
    inp.addEventListener('keydown', (e) => e.stopPropagation());
    const b = h('button', { class: 'btn small', onclick: () => {
      if (inp.value.trim() === q.a) { state[i] = true; exp.className = 'quiz-exp ok'; exp.innerHTML = '⭕ 正解！ ' + (q.exp || ''); if (state.every(Boolean)) onAllCorrect(); }
      else { exp.className = 'quiz-exp ng'; exp.textContent = '❌ 違います。もう一度確認しましょう'; }
    } }, '回答');
    box.appendChild(h('div', { class: 'quiz-q' }, h('div', { class: 'q' }, q.q), h('div', { class: 'form-row' }, inp, b), exp));
  });
  box.isDone = () => state.every(Boolean);
  return box;
}

// lesson: {id,title,intro,tasks,quiz,quizInput,spec|machineTest,answer}
// ctx: タスクのcheckに渡すオブジェクト / runTest(): {ok, log}
export function mountLessonPanel(container, lesson, ctx, { runTest, next, chapterTitle } = {}) {
  container.innerHTML = '';
  container.classList.remove('hidden');
  const done = { quiz: !lesson.quiz, quizInput: !lesson.quizInput, test: !(lesson.spec || lesson.machineTest), tasks: !lesson.tasks };
  const head = h('div', { class: 'ls-head' },
    h('div', { class: 'ls-ch' }, chapterTitle || ''),
    h('div', { class: 'ls-title' }, `${lesson.id}  ${lesson.title}`),
    progress.done(lesson.id) ? h('span', { class: 'badge ok' }, '修了') : null);
  const body = h('div', { class: 'ls-body' });
  body.appendChild(h('div', { class: 'ls-intro', html: lesson.intro || '' }));
  if (lesson.extra) lesson.extra(body, ctx);

  let taskEls = [];
  if (lesson.tasks) {
    const ul = h('ul', { class: 'tasks' });
    taskEls = lesson.tasks.map((t) => { const li = h('li', {}, h('span', { class: 'tick' }, '☐'), h('span', {}, t.t)); ul.appendChild(li); return li; });
    body.appendChild(h('h4', {}, '✅ やること'));
    body.appendChild(ul);
  }
  const doneBox = h('div', { class: 'ls-done hidden' });
  const complete = () => {
    if (!(done.quiz && done.quizInput && done.test && done.tasks)) return;
    if (!doneBox.classList.contains('hidden')) return;
    const first = progress.mark(lesson.id);
    doneBox.classList.remove('hidden');
    doneBox.innerHTML = '';
    doneBox.append(h('div', {}, '🎉 レッスン完了！'));
    if (next) doneBox.append(h('button', { class: 'btn primary', onclick: next }, '次のレッスンへ ▶'));
    if (first) toast(`レッスン ${lesson.id} 修了！`, 'ok');
  };
  if (lesson.quiz) {
    body.appendChild(h('h4', {}, '❓ 確認クイズ'));
    body.appendChild(buildQuiz(lesson.quiz, () => { done.quiz = true; complete(); }));
  }
  if (lesson.quizInput) {
    body.appendChild(h('h4', {}, '❓ 確認問題'));
    body.appendChild(buildQuizInput(lesson.quizInput, () => { done.quizInput = true; complete(); }));
  }
  if (runTest) {
    const log = h('pre', { class: 'test-log hidden' });
    const b = h('button', { class: 'btn primary', onclick: () => {
      const r = runTest();
      log.classList.remove('hidden');
      log.className = 'test-log ' + (r.ok ? 'ok' : 'ng');
      log.textContent = (r.ok ? '◎ 合格！仕様どおり動作しました\n\n' : '× 不合格\n\n') + r.log.join('\n');
      if (r.ok) { done.test = true; complete(); }
    } }, '▶ 自動判定');
    body.appendChild(h('h4', {}, '🧪 自動判定'));
    body.appendChild(h('p', { class: 'note' }, 'エディタのプログラム（変換済み）を、仕様どおりの入力パターンで試験します。'));
    body.appendChild(b); body.appendChild(log);
    if (lesson.answer) {
      const ans = h('div', { class: 'answer hidden', html: lesson.answer });
      body.appendChild(h('button', { class: 'link', onclick: () => ans.classList.toggle('hidden') }, '解答例を見る ▼'));
      body.appendChild(ans);
    }
  }
  body.appendChild(doneBox);
  container.append(head, body);

  const timer = setInterval(() => {
    if (!document.body.contains(container)) { clearInterval(timer); return; }
    if (!lesson.tasks) return;
    let all = true;
    lesson.tasks.forEach((t, i) => {
      let ok = false;
      try { ok = !!t.check(ctx); } catch { ok = false; }
      if (ok) t._done = true; // 一度達成したら保持
      ok = ok || t._done;
      taskEls[i].classList.toggle('ok', ok);
      taskEls[i].firstChild.textContent = ok ? '☑' : '☐';
      if (!ok) all = false;
    });
    if (all && !done.tasks) { done.tasks = true; complete(); }
  }, 300);
  lesson.tasks && lesson.tasks.forEach((t) => { t._done = false; });
  complete();
  return { stop: () => clearInterval(timer) };
}
