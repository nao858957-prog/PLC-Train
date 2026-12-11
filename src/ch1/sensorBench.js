// 第1章：センサ実習台（近接センサ・光電センサ・シリンダスイッチの種類と調整）
import { h } from '../ui.js';

// ---- 近接センサ（誘導形）：材質による検出距離の低減 ----
export const MATERIALS = [
  { id: 'fe', name: '鉄（SS400）', k: 1.0 },
  { id: 'sus', name: 'ステンレス（SUS304）', k: 0.7 },
  { id: 'bs', name: '真鍮', k: 0.5 },
  { id: 'al', name: 'アルミ', k: 0.45 },
  { id: 'cu', name: '銅', k: 0.4 },
  { id: 'resin', name: '樹脂（非金属）', k: 0 },
];
export const PROX_TYPES = [
  { id: 'm12s', name: 'M12 シールド形（定格 2mm）', sn: 2, d: 12, shield: true },
  { id: 'm18s', name: 'M18 シールド形（定格 5mm）', sn: 5, d: 18, shield: true },
  { id: 'm18u', name: 'M18 非シールド形（定格 8mm）', sn: 8, d: 18, shield: false },
];
// ---- 光電センサ：受光量（0〜100）の目安 ----
export const WORKS = [
  { id: 'box', name: '段ボール箱' }, { id: 'black', name: '黒い樹脂' }, { id: 'white', name: '白い樹脂' },
  { id: 'clear', name: '透明ボトル' }, { id: 'metal', name: '光沢のある金属' },
];
export const PHOTO_TYPES = [
  { id: 'thru', name: '透過形', none: 100, lv: { box: 3, black: 3, white: 3, clear: 72, metal: 3 }, mode: 'D' },
  { id: 'retro', name: '回帰反射形', none: 90, lv: { box: 6, black: 4, white: 8, clear: 68, metal: 86 }, mode: 'D' },
  { id: 'diff', name: '拡散反射形', none: 12, lv: { box: 55, black: 36, white: 85, clear: 18, metal: 42 }, mode: 'L' },
];
const MARGIN = 8;

export function photoEval(typeId, workId, th, mode) {
  const t = PHOTO_TYPES.find((x) => x.id === typeId);
  const on = (lv) => (mode === 'L' ? lv >= th : lv < th);
  const lw = t.lv[workId], ln = t.none;
  const correct = on(lw) && !on(ln);
  const stable = correct && Math.abs(lw - th) >= MARGIN && Math.abs(ln - th) >= MARGIN;
  return { lw, ln, correct, stable, on };
}
export function proxEval(typeId, matId, dist) {
  const t = PROX_TYPES.find((x) => x.id === typeId), m = MATERIALS.find((x) => x.id === matId);
  const sd = t.sn * m.k;
  return { sd, detect: sd > 0 && dist <= sd, stable: sd > 0 && dist <= sd * 0.8 && dist >= 0.3 };
}
export const CYL_TYPES = [
  { id: 'reed', name: 'リードスイッチ式（有接点・2線）', half: 6, hys: 1.5 },
  { id: 'ss', name: '無接点式（3線 NPN）', half: 4.5, hys: 0.8 },
];

export class SensorBench {
  constructor(container, { onExit } = {}) {
    this.state = {};
    this.reset(false);
    this.t = 0;
    this.root = h('div', { class: 'bench hidden' });
    container.appendChild(this.root);
    const tabs = h('div', { class: 'bench-tabs' });
    this.tabBtns = {};
    for (const [id, label] of [['prox', '🧲 近接センサ'], ['photo', '💡 光電センサ'], ['cyl', '🔩 シリンダスイッチ']]) {
      const b = h('button', { class: 'bench-tab', onclick: () => this.setTab(id) }, label);
      this.tabBtns[id] = b; tabs.appendChild(b);
    }
    tabs.append(h('span', { style: { flex: 1 } }), h('button', { class: 'btn small', onclick: () => onExit && onExit() }, '🗄️ 3D制御盤に戻る'));
    this.canvas = h('canvas', { class: 'bench-cv' });
    this.side = h('div', { class: 'bench-side' });
    this.root.append(tabs, h('div', { class: 'bench-main' }, h('div', { class: 'bench-cvwrap' }, this.canvas), this.side));
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(this.canvas.parentElement);
    this.setTab('prox');
  }
  // 状態を初期化（オブジェクトは同じものを使い続ける：レッスンのcheckが参照しているため）
  reset(rebuild = true) {
    const s = this.state;
    for (const k of Object.keys(s)) delete s[k];
    Object.assign(s, {
      tab: s.tab || 'prox', seen: new Set(), on: new Set(),
      prox: { type: 'm18s', mat: 'fe', dist: 6 },
      photo: { type: 'thru', work: 'box', th: 50, mode: 'D' },
      cyl: { type: 'reed', sw: 88, piston: 0, target: 0, showRange: false },
      done: {},
    });
    this.cylOn = false;
    if (rebuild) this.setTab('prox');
  }
  get visible() { return !this.root.classList.contains('hidden'); }
  show(tab) { this.root.classList.remove('hidden'); if (tab) this.setTab(tab); this.resize(); }
  hide() { this.root.classList.add('hidden'); }
  dispose() { this.ro.disconnect(); this.root.remove(); }
  resize() {
    const w = this.canvas.parentElement.clientWidth, hh = this.canvas.parentElement.clientHeight;
    if (!w || !hh) return;
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = w * dpr; this.canvas.height = hh * dpr;
    this.canvas.style.width = w + 'px'; this.canvas.style.height = hh + 'px';
    this.W = w; this.H = hh; this.dpr = dpr;
  }

  setTab(id) {
    const s = this.state;
    s.tab = id; s.seen.add(id);
    for (const k in this.tabBtns) this.tabBtns[k].classList.toggle('cur', k === id);
    this.side.innerHTML = '';
    if (id === 'prox') this.buildProx(); else if (id === 'photo') this.buildPhoto(); else this.buildCyl();
  }

  // ---------- 操作パネル ----------
  sel(list, val, fn) {
    const e = h('select', {}, ...list.map((x) => h('option', { value: x.id, selected: x.id === val }, x.name)));
    e.onchange = () => fn(e.value);
    return e;
  }
  slider(min, max, step, val, fn, unit) {
    const out = h('b', {}, String(val) + unit);
    const e = h('input', { type: 'range', min, max, step, value: val });
    e.oninput = () => { fn(+e.value); out.textContent = (+e.value).toFixed(step < 1 ? 1 : 0) + unit; };
    return [e, out];
  }
  row(label, ...els) { return h('div', { class: 'bench-row' }, h('label', {}, label), ...els); }

  buildProx() {
    const p = this.state.prox;
    const [sl, out] = this.slider(0, 12, 0.1, p.dist, (v) => { p.dist = v; }, ' mm');
    this.side.append(
      h('div', { class: 'bench-title' }, '近接センサ（誘導形）'),
      this.row('センサ', this.sel(PROX_TYPES, p.type, (v) => { p.type = v; })),
      this.row('検出体の材質', this.sel(MATERIALS, p.mat, (v) => { p.mat = v; })),
      this.row('検出距離', sl, out),
      this.info = h('div', { class: 'bench-info' }),
      h('div', { class: 'bench-text', html: `<p>コイルで<b>高周波の磁界</b>を出し、<b>金属</b>が近づくと生じる渦電流を検出します。非接触・汚れや油に強く、位置決めの原点やワーク有無に多用されます。</p>
<ul><li><b>検出できるのは金属だけ</b>。鉄が最もよく、アルミ・銅・真鍮は検出距離が<b>大きく低下</b>（鉄の4〜5割）</li>
<li>設定距離は<b>定格検出距離の約80%以内</b>（温度・ばらつき・振動の余裕）。ギリギリだと「たまに検出しない」</li>
<li><b>シールド形</b>：周囲の金属に埋め込み可、距離は短い。<b>非シールド形</b>：距離は長いが周囲の金属を拾うので埋め込み不可</li>
<li>2線式（リーク電流に注意）／3線式（NPN・PNP）がある。交換時は形式を合わせる</li></ul>
<p class="note">💡 ナットの締めすぎでネジ部が割れる・ワークがぶつかって検出面が欠けるのもよくある故障です。</p>` }));
  }
  buildPhoto() {
    const p = this.state.photo;
    const modeSel = h('select', {}, h('option', { value: 'L' }, 'L-ON（入光時ON）'), h('option', { value: 'D' }, 'D-ON（遮光時ON）'));
    modeSel.value = p.mode;
    modeSel.onchange = () => { p.mode = modeSel.value; };
    const [sl, out] = this.slider(5, 95, 1, p.th, (v) => { p.th = v; }, '');
    this.side.append(
      h('div', { class: 'bench-title' }, '光電センサ'),
      this.row('方式', this.sel(PHOTO_TYPES, p.type, (v) => { p.type = v; p.mode = PHOTO_TYPES.find((x) => x.id === v).mode; modeSel.value = p.mode; })),
      this.row('ワーク', this.sel(WORKS, p.work, (v) => { p.work = v; })),
      this.row('動作モード', modeSel),
      this.row('しきい値（感度）', sl, out),
      this.info = h('div', { class: 'bench-info' }),
      h('div', { class: 'bench-text', html: `<table class="tbl"><tr><th>方式</th><th>しくみ</th><th>得意・苦手</th></tr>
<tr><td>透過形</td><td>投光器と受光器を向かい合わせ、光が<b>遮られる</b>と検出</td><td>距離が長く確実。2台必要・光軸合わせが要る</td></tr>
<tr><td>回帰反射形</td><td>反射板で光を戻す。遮ると検出</td><td>配線が片側で済む。<b>光沢物・透明物が苦手</b></td></tr>
<tr><td>拡散反射形</td><td>ワークに当たって<b>返ってきた光</b>で検出</td><td>1台で済む。<b>色（黒）・背景</b>の影響を受けやすい</td></tr></table>
<p>アンプの表示は<b>受光量</b>。しきい値を「ワークあり」と「ワークなし」の<b>ちょうど中間</b>に置くと、汚れや電圧変動に強くなります（ティーチング機能はこれを自動でやるもの）。</p>
<p class="note">💡 レンズの汚れで受光量が下がると、余裕の少ない設定から先に誤動作します。</p>` }));
  }
  buildCyl() {
    const c = this.state.cyl;
    const [sl, out] = this.slider(60, 120, 0.5, c.sw, (v) => { c.sw = v; }, ' mm');
    const rng = h('input', { type: 'checkbox', checked: c.showRange });
    rng.onchange = () => { c.showRange = rng.checked; };
    this.side.append(
      h('div', { class: 'bench-title' }, 'シリンダスイッチ（オートスイッチ）'),
      this.row('スイッチの種類', this.sel(CYL_TYPES, c.type, (v) => { c.type = v; })),
      this.row('シリンダ', h('button', { class: 'btn small', onclick: () => { c.target = 100; } }, '前進'), h('button', { class: 'btn small', onclick: () => { c.target = 0; } }, '後退')),
      this.row('前進端SWの位置', sl, out),
      h('label', { class: 'chk' }, rng, ' 動作範囲を表示する（実機では見えません）'),
      this.info = h('div', { class: 'bench-info' }),
      h('div', { class: 'bench-text', html: `<p>ピストンに付いた<b>磁石</b>を、チューブの外側に付けたスイッチで検出します。前進端・後退端の確認に使います。</p>
<h5>最適位置の合わせ方</h5>
<ol><li>シリンダを<b>前進端</b>まで出す（エアを入れた状態で）</li>
<li>スイッチを動かして<b>LEDが点灯した位置</b>を覚える</li>
<li>さらに同じ向きに動かして<b>消灯する位置</b>を確認</li>
<li>その<b>中央</b>で固定する（端だと振動・温度で検出が不安定）</li></ol>
<ul><li><b>リード式</b>：接点式・2線。安価だが寿命・チャタリングあり、動作範囲が広い</li>
<li><b>無接点式</b>：半導体・長寿命・3線が多い。動作範囲は狭め</li>
<li>止めネジの緩みで位置がずれるのが定番トラブル（→ 1-11）</li></ul>` }));
  }

  // ---------- 更新・描画 ----------
  update(dt) {
    this.t += dt;
    const s = this.state;
    const c = s.cyl;
    if (c.piston !== c.target) {
      const d = Math.sign(c.target - c.piston) * dt * 0.12;
      c.piston = Math.abs(c.target - c.piston) <= Math.abs(d) ? c.target : c.piston + d;
    }
    this.evalAll();
    if (this.visible) this.draw();
  }
  evalAll() {
    const s = this.state;
    // 近接：検出体が±0.25mm振動している
    const p = s.prox;
    const wob = Math.sin(this.t / 90) * 0.25;
    const pe = proxEval(p.type, p.mat, p.dist + wob);
    const pe0 = proxEval(p.type, p.mat, p.dist);
    this.prox = { ...pe, wob, stable: pe0.stable };
    if (pe.detect) s.on.add('prox');
    if (p.mat === 'al' && pe0.stable) s.done.proxAl = true;
    // 光電：ワークが周期的に通過
    const ph = s.photo;
    const cyc = (this.t % 4000) / 4000;
    const u = -0.2 + cyc * 1.4;            // 0＝投光器, 1＝受光器（反射板・背景）の位置
    const present = u > 0.1 && u < 0.9;
    const ev = photoEval(ph.type, ph.work, ph.th, ph.mode);
    const noise = Math.sin(this.t / 37) * 2;
    const lv = Math.max(0, Math.min(100, (present ? ev.lw : ev.ln) + noise));
    const out = ph.mode === 'L' ? lv >= ph.th : lv < ph.th;
    this.photo = { ...ev, u, present, lv, out };
    if (out && present) s.on.add('photo');
    if (ev.stable && ph.work === 'clear') s.done.photoClear = true;
    if (ev.stable && ph.work === 'black' && ph.type === 'diff') s.done.photoBlack = true;
    // シリンダスイッチ（ヒステリシスあり）
    const c = s.cyl, ct = CYL_TYPES.find((x) => x.id === c.type);
    const dist = Math.abs(c.sw - c.piston);
    const prev = !!this.cylOn;
    this.cylOn = prev ? dist <= ct.half + ct.hys : dist <= ct.half;
    if (this.cylOn) s.on.add('cyl');
    this.cylCenter = Math.abs(c.sw - 100) <= 1.5;
    if (c.piston === 100 && this.cylCenter && this.cylOn) s.done.cyl = true;
    this.updateInfo();
  }
  updateInfo() {
    if (!this.info || this._infoT && this.t - this._infoT < 150) return;
    this._infoT = this.t;
    const s = this.state;
    const tag = (ok, a, b) => `<span class="${ok ? 'bi-ok' : 'bi-ng'}">${ok ? a : b}</span>`;
    if (s.tab === 'prox') {
      const p = this.prox, t = PROX_TYPES.find((x) => x.id === s.prox.type), m = MATERIALS.find((x) => x.id === s.prox.mat);
      this.info.innerHTML = p.sd === 0
        ? `<b>${m.name}は検出できません</b>（誘導形は金属専用。樹脂なら静電容量形や光電センサ）`
        : `実際の検出距離：定格 ${t.sn}mm × ${m.k} = <b>${p.sd.toFixed(2)} mm</b><br>安定検出の目安：<b>${(p.sd * 0.8).toFixed(2)} mm 以内</b>（0.3mm以上離す）<br>判定：${s.prox.dist < 0.3 ? tag(false, '', '近すぎ（ワークが当たる）') : tag(p.stable, '安定して検出', p.detect || s.prox.dist <= p.sd * 1.05 ? '不安定（振動でON/OFFがばたつく）' : '検出しない')}`;
    } else if (s.tab === 'photo') {
      const p = this.photo, ph = s.photo;
      const ok = p.correct;
      this.info.innerHTML = `受光量：ワークなし <b>${p.ln}</b> ／ ワークあり <b>${p.lw}</b> ／ しきい値 <b>${ph.th}</b><br>判定：${tag(p.stable, '安定して検出', ok ? '検出はするが余裕が少ない（汚れで誤動作）' : 'ワークを正しく検出できていない')}${!ok && Math.abs(p.lw - p.ln) < 10 ? '<br><span class="bi-ng">→ 受光量の差がほとんどない。方式を変えることを検討</span>' : ''}`;
    } else {
      const c = s.cyl;
      this.info.innerHTML = `ピストン位置：<b>${c.piston.toFixed(0)} mm</b>（前進端 100mm）<br>スイッチ：${this.cylOn ? '<b style="color:#e06000">ON（LED点灯）</b>' : 'OFF'}<br>判定：${c.piston < 100 ? 'シリンダを前進端まで出して調整しましょう' : tag(this.cylCenter && this.cylOn, '動作範囲の中央で検出している', this.cylOn ? '検出はするが範囲の端（ずれやすい）' : '前進端なのに検出していない')}`;
    }
  }

  draw() {
    const g = this.canvas.getContext('2d');
    if (!this.W) return;
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    g.fillStyle = '#f6f8fb'; g.fillRect(0, 0, this.W, this.H);
    if (this.state.tab === 'prox') this.drawProx(g);
    else if (this.state.tab === 'photo') this.drawPhoto(g);
    else this.drawCyl(g);
  }
  led(g, x, y, on, color, label) {
    g.beginPath(); g.arc(x, y, 7, 0, 7);
    g.fillStyle = on ? color : '#555'; g.fill();
    if (on) { g.shadowColor = color; g.shadowBlur = 12; g.fill(); g.shadowBlur = 0; }
    g.strokeStyle = '#222'; g.lineWidth = 1; g.stroke();
    if (label) { g.fillStyle = '#333'; g.font = '12px sans-serif'; g.textAlign = 'center'; g.fillText(label, x, y + 22); }
  }
  drawProx(g) {
    const p = this.state.prox, t = PROX_TYPES.find((x) => x.id === p.type), m = MATERIALS.find((x) => x.id === p.mat);
    const S = Math.min(32, (this.W - 360) / 14); // 1mm あたりのpx
    const cy = this.H / 2, face = 300;
    const r = t.d * 3.5;
    // 本体
    g.fillStyle = '#9aa3ad'; g.fillRect(40, cy - r, face - 40, r * 2);
    g.strokeStyle = '#6b737c';
    for (let x = 60; x < face - (t.shield ? 4 : 30); x += 6) { g.beginPath(); g.moveTo(x, cy - r); g.lineTo(x + 3, cy + r); g.stroke(); }
    g.fillStyle = '#4c545d'; g.fillRect(150, cy - r - 8, 22, r * 2 + 16); g.fillRect(230, cy - r - 8, 22, r * 2 + 16);
    g.fillStyle = t.shield ? '#9aa3ad' : '#3c8fd8'; g.fillRect(face - (t.shield ? 6 : 30), cy - r, t.shield ? 6 : 30, r * 2);
    g.fillStyle = '#3c8fd8'; g.fillRect(face - 6, cy - r + 2, 6, r * 2 - 4);
    g.fillStyle = '#333'; g.fillRect(10, cy - 5, 30, 10);
    // 磁界
    const sd = this.prox.sd;
    g.strokeStyle = 'rgba(60,140,220,.35)'; g.lineWidth = 1.5;
    for (let i = 1; i <= 4; i++) { g.beginPath(); g.ellipse(face, cy, t.sn * S * i / 4, r * (0.6 + i * 0.12), 0, -Math.PI / 2, Math.PI / 2); g.stroke(); }
    // 範囲
    const x0 = face;
    if (sd > 0) {
      g.fillStyle = 'rgba(15,157,88,.13)'; g.fillRect(x0, cy + r + 30, sd * 0.8 * S, 16);
      g.fillStyle = 'rgba(224,138,0,.18)'; g.fillRect(x0 + sd * 0.8 * S, cy + r + 30, sd * 0.2 * S, 16);
      g.fillStyle = '#0b6b37'; g.font = '11px sans-serif'; g.textAlign = 'left';
      g.fillText('安定検出域', x0 + 4, cy + r + 42);
    }
    g.strokeStyle = '#d93025'; g.setLineDash([4, 3]);
    g.beginPath(); g.moveTo(x0 + t.sn * S, cy - r - 40); g.lineTo(x0 + t.sn * S, cy + r + 50); g.stroke();
    g.setLineDash([]);
    g.fillStyle = '#d93025'; g.textAlign = 'center'; g.fillText(`定格 ${t.sn}mm（鉄）`, x0 + t.sn * S, cy - r - 46);
    // 目盛
    g.strokeStyle = '#888'; g.fillStyle = '#555'; g.font = '11px sans-serif';
    for (let mm = 0; mm <= 12; mm++) {
      const x = x0 + mm * S;
      g.beginPath(); g.moveTo(x, cy + r + 56); g.lineTo(x, cy + r + (mm % 2 ? 62 : 66)); g.stroke();
      if (mm % 2 === 0) g.fillText(mm + 'mm', x, cy + r + 80);
    }
    // 検出体
    const xd = x0 + (p.dist + this.prox.wob) * S;
    const col = { fe: '#6d7378', sus: '#b8c0c8', bs: '#c9a640', al: '#d9dde2', cu: '#c46a3a', resin: '#eaeaea' }[p.mat];
    g.fillStyle = col; g.fillRect(xd, cy - r * 1.4, 26, r * 2.8);
    g.strokeStyle = '#444'; g.strokeRect(xd, cy - r * 1.4, 26, r * 2.8);
    g.fillStyle = '#333'; g.textAlign = 'left'; g.font = '12px sans-serif';
    g.fillText(m.name, xd + 32, cy + 4);
    g.fillText('↔ 振動 ±0.25mm', xd + 32, cy + 22);
    // LED
    this.led(g, 70, cy - r - 30, true, '#2ecc40', '電源');
    this.led(g, 110, cy - r - 30, this.prox.detect, '#ff8c1a', '動作');
    this.led(g, 150 + 40, cy - r - 30, this.prox.detect && this.prox.stable, '#2ecc40', '安定');
    g.fillStyle = '#333'; g.font = 'bold 14px sans-serif'; g.textAlign = 'left';
    g.fillText(t.name, 20, 30);
  }
  drawPhoto(g) {
    const ph = this.state.photo, t = PHOTO_TYPES.find((x) => x.id === ph.type), p = this.photo;
    const W = this.W, cy = this.H * 0.36;
    const L = 80, R = Math.max(L + 300, W - 220);
    // コンベア
    g.fillStyle = '#3b3f45'; g.fillRect(L - 30, cy + 46, R - L + 60, 14);
    // ワーク
    const wx = L + p.u * (R - L);
    const wcol = { box: '#c8a46a', black: '#222', white: '#fafafa', clear: 'rgba(180,220,255,.45)', metal: '#cfd6dd' }[ph.work];
    g.fillStyle = wcol; g.fillRect(wx - 22, cy - 10, 44, 56);
    g.strokeStyle = '#555'; g.strokeRect(wx - 22, cy - 10, 44, 56);
    const mid = (L + R) / 2;
    const block = p.present;
    // センサ・光路
    const sensor = (x, label, flip) => {
      g.fillStyle = '#2b5596'; g.fillRect(x - 20, cy - 6, 40, 28);
      g.fillStyle = '#9fd0ff'; g.fillRect(flip ? x - 22 : x + 18, cy, 4, 16);
      g.fillStyle = '#333'; g.font = '12px sans-serif'; g.textAlign = 'center'; g.fillText(label, x, cy - 14);
    };
    g.lineWidth = 6;
    const beam = (x1, x2, a) => { g.strokeStyle = `rgba(255,60,40,${a})`; g.beginPath(); g.moveTo(x1, cy + 8); g.lineTo(x2, cy + 8); g.stroke(); };
    if (t.id === 'thru') {
      sensor(L, '投光器', false); sensor(R, '受光器', true);
      const wl = wx - 22;
      if (block) { beam(L + 22, wl, .8); if (ph.work === 'clear') beam(wl + 44, R - 22, .45); }
      else beam(L + 22, R - 22, .8);
    } else if (t.id === 'retro') {
      sensor(L, '投受光器', false);
      g.fillStyle = '#d93025'; g.fillRect(R - 6, cy - 6, 12, 30); g.fillStyle = '#333'; g.font = '12px sans-serif'; g.fillText('反射板', R, cy - 14);
      const wl = wx - 22;
      if (block) { beam(L + 22, wl, .8); if (ph.work === 'clear') beam(wl + 44, R - 6, .4); if (ph.work === 'metal') { g.fillStyle = '#d93025'; g.font = '11px sans-serif'; g.fillText('鏡面反射で光が戻る！', wx, cy - 20); } }
      else beam(L + 22, R - 6, .8);
    } else {
      sensor(L, '投受光器', false);
      const wl = wx - 22;
      if (block) beam(L + 22, wl, .2 + p.lw / 120);
      else { beam(L + 22, R + 20, .3); g.fillStyle = '#888'; g.fillRect(R + 20, cy - 30, 10, 90); g.fillStyle = '#555'; g.font = '11px sans-serif'; g.fillText('背景', R + 25, cy - 36); }
    }
    g.lineWidth = 1;
    // アンプ表示
    const ax = 30, ay = this.H * 0.62, aw = Math.min(560, W - 60);
    g.fillStyle = '#1d2229'; g.fillRect(ax, ay, aw, 120);
    g.fillStyle = '#ff5a3c'; g.font = 'bold 30px Consolas, monospace'; g.textAlign = 'left';
    g.fillText(String(Math.round(p.lv)).padStart(4, ' '), ax + 14, ay + 42);
    g.fillStyle = '#4cd964'; g.font = 'bold 18px Consolas, monospace';
    g.fillText('th ' + ph.th, ax + 14, ay + 70);
    g.fillStyle = '#ccc'; g.font = '11px sans-serif';
    g.fillText('受光量', ax + 100, ay + 22);
    g.fillText(ph.mode === 'L' ? 'L-ON' : 'D-ON', ax + 14, ay + 100);
    this.led(g, ax + 120, ay + 94, p.out, '#ff8c1a', '');
    g.fillStyle = '#ccc'; g.fillText('出力', ax + 136, ay + 98);
    // バー
    const bx = ax + 200, bw = aw - 220;
    const X = (v) => bx + v / 100 * bw;
    g.fillStyle = '#39414b'; g.fillRect(bx, ay + 30, bw, 14); g.fillRect(bx, ay + 66, bw, 14);
    g.fillStyle = '#7fb3ff'; g.fillRect(bx, ay + 30, X(p.ln) - bx, 14);
    g.fillStyle = '#ffb347'; g.fillRect(bx, ay + 66, X(p.lw) - bx, 14);
    g.fillStyle = '#ddd'; g.font = '11px sans-serif';
    g.fillText('ワークなし ' + p.ln, bx, ay + 24); g.fillText('ワークあり ' + p.lw, bx, ay + 60);
    g.fillStyle = 'rgba(76,217,100,.2)'; g.fillRect(X(ph.th - MARGIN), ay + 26, X(ph.th + MARGIN) - X(ph.th - MARGIN), 60);
    g.strokeStyle = '#4cd964'; g.lineWidth = 2; g.beginPath(); g.moveTo(X(ph.th), ay + 22); g.lineTo(X(ph.th), ay + 90); g.stroke(); g.lineWidth = 1;
    g.fillStyle = '#4cd964'; g.fillText('しきい値', X(ph.th) - 20, ay + 104);
    g.fillStyle = '#333'; g.font = 'bold 14px sans-serif'; g.fillText(t.name + '　（デジタルアンプの表示）', ax, ay - 10);
  }
  drawCyl(g) {
    const c = this.state.cyl, ct = CYL_TYPES.find((x) => x.id === c.type);
    const S = Math.min(6, (this.W - 160) / 190);
    const x0 = 60, cy = this.H * 0.42;
    const X = (mm) => x0 + 30 + mm * S;
    // チューブ
    g.fillStyle = '#c8ced5'; g.fillRect(x0, cy - 34, 30 + 110 * S, 68);
    g.strokeStyle = '#7a828b'; g.strokeRect(x0, cy - 34, 30 + 110 * S, 68);
    g.fillStyle = '#6f7780'; g.fillRect(x0 - 16, cy - 40, 16, 80); g.fillRect(x0 + 30 + 110 * S, cy - 40, 16, 80);
    // ピストン・ロッド
    const px = X(c.piston);
    g.fillStyle = '#e3e6ea'; g.fillRect(px, cy - 8, 110 * S + 40, 16);
    g.fillStyle = '#556'; g.fillRect(px - 16, cy - 30, 22, 60);
    g.fillStyle = '#d93025'; g.fillRect(px - 8, cy - 30, 6, 60);
    g.fillStyle = '#333'; g.font = '11px sans-serif'; g.textAlign = 'center'; g.fillText('磁石', px - 5, cy + 46);
    // 動作範囲
    if (c.showRange) {
      g.fillStyle = 'rgba(255,140,26,.18)';
      g.fillRect(X(c.piston - ct.half), cy - 34, ct.half * 2 * S, 68);
    }
    // 目盛
    g.strokeStyle = '#888'; g.fillStyle = '#555';
    for (let mm = 0; mm <= 120; mm += 5) {
      const x = X(mm);
      g.beginPath(); g.moveTo(x, cy + 60); g.lineTo(x, cy + (mm % 10 ? 64 : 68)); g.stroke();
      if (mm % 20 === 0) g.fillText(mm + '', x, cy + 82);
    }
    g.fillText('mm（ピストン位置）', X(60), cy + 98);
    g.strokeStyle = '#1d5fd1'; g.setLineDash([4, 3]); g.beginPath(); g.moveTo(X(100), cy - 30); g.lineTo(X(100), cy + 100); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#1d5fd1'; g.fillText('前進端（100mm）', X(100), cy + 114);
    // 後退端スイッチ（固定・調整済み）
    const sw = (mm, on, label) => {
      const x = X(mm);
      g.fillStyle = '#2a2f36'; g.fillRect(x - 12, cy - 52, 24, 16);
      g.fillStyle = '#888'; g.fillRect(x - 3, cy - 36, 6, 4);
      g.beginPath(); g.arc(x + 6, cy - 44, 4, 0, 7); g.fillStyle = on ? '#ff3b1f' : '#552'; g.fill();
      if (on) { g.shadowColor = '#f40'; g.shadowBlur = 10; g.fill(); g.shadowBlur = 0; }
      g.fillStyle = '#333'; g.font = '11px sans-serif'; g.fillText(label, x, cy - 58);
      g.strokeStyle = '#444'; g.beginPath(); g.moveTo(x - 12, cy - 44); g.quadraticCurveTo(x - 40, cy - 80, x - 70, cy - 90); g.stroke();
    };
    sw(0, Math.abs(c.piston) <= ct.half, '後退端SW');
    sw(c.sw, this.cylOn, '前進端SW');
    g.fillStyle = '#333'; g.font = 'bold 14px sans-serif'; g.textAlign = 'left';
    g.fillText(ct.name, 20, 30);
    if (c.type === 'reed' && this.cylOn && Math.abs(Math.abs(c.sw - c.piston) - ct.half) < 1.2 && Math.floor(this.t / 60) % 2) {
      g.fillStyle = '#d93025'; g.fillText('⚡ 範囲の端：振動でチャタリング（ON/OFFのばたつき）が起きやすい', 20, this.H - 30);
    }
  }
}
