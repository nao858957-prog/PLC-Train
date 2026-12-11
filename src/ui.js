// 小さなDOMヘルパー群
export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k in el && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) {
    if (c === null || c === undefined || c === false) continue;
    el.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
  }
  return el;
}

let toastBox;
export function toast(msg, kind = 'info', ms = 3500) {
  if (!toastBox) { toastBox = h('div', { class: 'toast-box' }); document.body.appendChild(toastBox); }
  const t = h('div', { class: 'toast ' + kind, html: msg });
  toastBox.appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, ms);
}

// ドラッグ可能なウィンドウ（ダイアログ）
export function win(title, body, opts = {}) {
  const close = () => { w.remove(); opts.onClose && opts.onClose(); };
  const tb = h('div', { class: 'win-title' }, h('span', {}, title), h('button', { class: 'win-x', onclick: close, title: '閉じる' }, '×'));
  const w = h('div', { class: 'win' + (opts.modal ? ' modal' : '') + (opts.cls ? ' ' + opts.cls : '') }, tb, h('div', { class: 'win-body' }, body));
  if (opts.width) w.style.width = opts.width + 'px';
  const host = opts.modal ? h('div', { class: 'modal-bg' }, w) : w;
  document.body.appendChild(host);
  w.style.left = (opts.x ?? Math.max(20, (window.innerWidth - (opts.width || 420)) / 2)) + 'px';
  w.style.top = (opts.y ?? Math.max(40, window.innerHeight * 0.18)) + 'px';
  let dx, dy, drag = false;
  tb.addEventListener('pointerdown', (e) => { if (e.target.tagName === 'BUTTON') return; drag = true; dx = e.clientX - w.offsetLeft; dy = e.clientY - w.offsetTop; tb.setPointerCapture(e.pointerId); });
  tb.addEventListener('pointermove', (e) => { if (!drag) return; w.style.left = (e.clientX - dx) + 'px'; w.style.top = Math.max(0, e.clientY - dy) + 'px'; });
  tb.addEventListener('pointerup', () => { drag = false; });
  const api = { el: w, close: () => { (opts.modal ? host : w).remove(); opts.onClose && opts.onClose(); } };
  tb.querySelector('.win-x').onclick = api.close;
  return api;
}

export function confirmBox(title, msg, buttons = ['はい', 'いいえ']) {
  return new Promise((res) => {
    const body = h('div', {}, h('div', { class: 'msg', html: msg }));
    const row = h('div', { class: 'btn-row' });
    let w, answered = false;
    // 先に答えを確定してから閉じる（close時のonCloseで「キャンセル」扱いにならないように）
    const answer = (i) => { if (answered) return; answered = true; res(i); };
    buttons.forEach((b, i) => row.appendChild(h('button', { class: 'btn' + (i === 0 ? ' primary' : ''), onclick: () => { answer(i); w.close(); } }, b)));
    body.appendChild(row);
    w = win(title, body, { modal: true, width: 420, onClose: () => answer(-1) });
    setTimeout(() => row.querySelector('button')?.focus(), 0);
  });
}

// ---- 学習進捗 ----
const KEY = 'plctrain.progress.v1';
export const progress = {
  get() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } },
  done(id) { return !!this.get()[id]; },
  mark(id) { const p = this.get(); if (!p[id]) { p[id] = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* 保存不可 */ } return true; } return false; },
  clear() { try { localStorage.removeItem(KEY); } catch { /* 保存不可 */ } },
};

export const store = {
  get(k, d) { try { const v = localStorage.getItem('plctrain.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('plctrain.' + k, JSON.stringify(v)); } catch { /* 保存不可 */ } },
};
