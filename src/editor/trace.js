// 波形モニタ（サンプリングトレース）：ビットデバイスのON/OFFを時間軸で記録し、一瞬の途切れを見つける
import { h, toast, win } from '../ui.js';
import { parseDev } from '../plc/plc.js';

const N = 3000;            // 10ms × 3000 = 30秒
const POST = 100;          // トリガ後に記録するサンプル数（1秒）
export const DEF_DEVS = ['X0', 'X1', 'X2', 'X3', 'M0', 'Y20'];

export class Trace {
  constructor() { this.on = false; this.set(DEF_DEVS); this.trig = { dev: 'M0', edge: 'F' }; }
  set(devs) { this.devs = devs; this.clear(); }
  clear() { this.buf = this.devs.map(() => new Uint8Array(N)); this.n = 0; this.left = -1; this.trigAt = -1; this.prev = null; }
  start() { this.clear(); this.on = true; }
  stop() { this.on = false; }
  // 毎スキャン呼ばれる
  sample(plc, dt, ed) {
    if (!this.on) return;
    this.devs.forEach((d, i) => { this.buf[i][this.n % N] = d && plc.getBit(d) ? 1 : 0; });
    if (this.trig.dev && this.left < 0) {
      const v = plc.getBit(this.trig.dev) ? 1 : 0;
      if (this.prev !== null && v !== this.prev && v === (this.trig.edge === 'R' ? 1 : 0)) { this.left = POST; this.trigAt = this.n; }
      this.prev = v;
    }
    this.n++;
    if (this.left > 0 && --this.left === 0) { this.on = false; ed.emit('traceTrig:' + this.trig.dev); }
  }
  get(i, k) { return this.buf[i][k % N]; }
  first() { return Math.max(0, this.n - N); }
  // 50ms以下の短いパルス（最短のもの）を探す
  short(i) {
    let best = null, st = this.first();
    for (let k = st + 1; k < this.n; k++) if (this.get(i, k) !== this.get(i, k - 1)) { if (st > this.first() && k - st <= 5 && (!best || k - st < best.len)) best = { at: st, len: k - st, v: this.get(i, k - 1) }; st = k; }
    return best;
  }
}

export function openTrace(ed) {
  const T = ed.trace;
  ed.emit('trace');
  document.querySelector('.tr-win .win-x')?.click();
  const cv = h('canvas', { class: 'tr-cv' });
  const stop = (x) => { x.addEventListener('keydown', (e) => e.stopPropagation()); return x; };
  const devs = stop(h('input', { value: T.devs.join(' '), style: { width: '230px' }, title: '最大8点。空白で区切る' }));
  const tdev = stop(h('input', { value: T.trig.dev, style: { width: '56px' } }));
  const edge = h('select', {}, h('option', { value: 'F', selected: T.trig.edge === 'F' }, 'OFFになったとき'), h('option', { value: 'R', selected: T.trig.edge === 'R' }, 'ONになったとき'));
  const span = h('select', {}, ...[[20, '0.2秒'], [100, '1秒'], [300, '3秒'], [1000, '10秒'], [3000, '30秒']].map(([v, l]) => h('option', { value: v, selected: v === 1000 }, l)));
  const st = h('span', { class: 'tr-st' });
  const pos = h('input', { type: 'range', min: 0, max: 1000, value: 1000, class: 'tr-pos' });
  const apply = () => {
    const list = devs.value.toUpperCase().split(/[\s,、]+/).filter(Boolean).slice(0, 8);
    const bad = list.find((d) => { const p = parseDev(d); return !p || ['D', 'SD'].includes(p.type); });
    const tr = tdev.value.trim().toUpperCase(), tp = tr && parseDev(tr);
    if (!list.length || bad || (tr && (!tp || ['D', 'SD'].includes(tp.type)))) { toast(`ビットデバイス（X・Y・M・T・C）を指定してください${bad ? '：' + bad.replace(/</g, '&lt;') : ''}`, 'err'); return false; }
    T.set(list.map((d) => parseDev(d).name)); T.trig = { dev: tp ? tp.name : '', edge: edge.value };
    return true;
  };
  let wasOn = false;
  const start = () => { if (!ed.online.conn.tested || !ed.online.connectedNow()) { toast('PLCと接続されていません', 'err'); return; } if (apply()) { T.start(); pos.value = 1000; } };
  const jump = (k) => { const total = T.n - T.first(), sp = +span.value; pos.value = total <= sp ? 1000 : Math.round(Math.max(0, Math.min(1, (k - T.first() - sp / 2) / (total - sp))) * 1000); };
  const zoomTo = (k) => { T.stop(); span.value = 20; jump(k); };
  const info = h('div', { class: 'tr-info' });
  let ik = '';
  const draw = () => {
    if (!document.body.contains(cv)) return;
    const dpr = window.devicePixelRatio || 1, W = 660, RH = 34, H = 26 + T.devs.length * RH + 8;
    if (cv.width !== W * dpr || cv.height !== H * dpr) { cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; }
    const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = '#0f1c26'; g.fillRect(0, 0, W, H);
    const L = 120, sp = +span.value, first = T.first(), total = T.n - first;
    const s0 = total <= sp ? first : first + Math.round((total - sp) * pos.value / 1000), px = (W - L - 8) / sp;
    if (wasOn && !T.on && T.trigAt >= 0) jump(T.trigAt);
    wasOn = T.on;
    g.font = '10px sans-serif'; g.textAlign = 'center';
    for (let i = 0; i <= 10; i++) { const x = L + (W - L - 8) * i / 10; g.strokeStyle = '#24394a'; g.beginPath(); g.moveTo(x, 20); g.lineTo(x, H); g.stroke(); g.fillStyle = '#8fb0c6'; const t = (s0 + sp * i / 10 - (T.trigAt >= 0 ? T.trigAt : 0)) / 100; if (i % 2 === 0) g.fillText(t.toFixed(2) + 's', x, 13); }
    T.devs.forEach((d, i) => {
      const y1 = 26 + i * RH + 6, y0 = y1 + 18;
      g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = 'bold 12px monospace'; g.fillText(d, 6, y1 + 9);
      g.fillStyle = '#8fd6a5'; g.font = '9px sans-serif'; g.fillText((ed.prog.comments?.[d] || '').slice(0, 11), 6, y1 + 21);
      g.strokeStyle = '#5dff7a'; g.lineWidth = 1.6; g.beginPath();
      let pv = null;
      for (let k = s0; k < Math.min(T.n, s0 + sp); k++) {
        const v = T.get(i, k), x = L + (k - s0) * px, y = v ? y1 : y0;
        if (pv === null) g.moveTo(x, y); else if (v !== pv) { g.lineTo(x, pv ? y1 : y0); g.lineTo(x, y); }
        g.lineTo(x + px, y); pv = v;
      }
      g.stroke();
    });
    if (T.trigAt >= s0 && T.trigAt < s0 + sp) { const x = L + (T.trigAt - s0) * px; g.strokeStyle = '#ff5a4a'; g.setLineDash([4, 3]); g.beginPath(); g.moveTo(x, 18); g.lineTo(x, H); g.stroke(); g.setLineDash([]); }
    st.textContent = T.on ? (T.left > 0 ? '● トリガ検出：記録中' : '● 記録中（トリガ待ち）') : T.trigAt >= 0 ? `■ 停止：${T.trig.dev} の変化を記録しました（赤線＝0秒）` : '■ 停止中';
    st.classList.toggle('on', T.on);
    const k = T.on + ':' + T.n;
    if (!T.on && k !== ik) {
      ik = k; info.innerHTML = '';
      const sh = T.devs.map((d, i) => [d, T.short(i)]).filter((x) => x[1]);
      if (T.n) info.append(h('b', {}, '50ms以下の短い変化：'), ...(sh.length ? sh.map(([d, x]) => h('button', { class: 'btn tiny', onclick: () => zoomTo(x.at) }, `${d} が ${x.len * 10}msだけ${x.v ? 'ON' : 'OFF'} 🔍`)) : ['なし']));
    } else if (T.on && ik) { ik = ''; info.innerHTML = ''; }
    requestAnimationFrame(draw);
  };
  win('波形モニタ（サンプリングトレース）', h('div', { class: 'tr' },
    h('div', { class: 'form-row' }, h('span', {}, 'デバイス'), devs, h('span', {}, 'トリガ'), tdev, edge),
    h('div', { class: 'form-row' }, h('button', { class: 'btn primary small', onclick: start }, '▶ 記録開始'), h('button', { class: 'btn small', onclick: () => T.stop() }, '■ 停止'), h('span', {}, '表示幅'), span, st),
    cv, pos, info, h('p', { class: 'note' }, '記録間隔は10ms（1スキャン）。トリガの変化から1秒後に自動停止し、その前後を見られます。ランプやモニタの目視では気づけない一瞬の途切れも、波形なら残ります。')), { width: 700, y: 170, x: Math.max(10, Math.min(350, window.innerWidth - 720)), cls: 'tr-win' });
  draw();
}
