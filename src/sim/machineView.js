// 模擬装置の2D表示と操作パネル
import { GEOM, FAULTS } from './machine.js';
import { h } from '../ui.js';

export class MachineView {
  constructor(container, machine, wiring, getInputs) {
    this.m = machine; this.w = wiring; this.getInputs = getInputs;
    this.root = h('div', { class: 'machine' });
    container.appendChild(this.root);
    this.canvas = h('canvas', { class: 'machine-canvas' });
    this.root.appendChild(h('div', { class: 'panel-title' }, '模擬装置（上から見た図）'));
    this.root.appendChild(this.canvas);
    this.buildPanel();
    this.resize();
  }

  resize() {
    const W = 440, H = 230, dpr = window.devicePixelRatio || 1;
    this.canvas.width = W * dpr; this.canvas.height = H * dpr;
    this.canvas.style.width = '100%';
    this.canvas.style.aspectRatio = `${W}/${H}`;
    this.W = W; this.H = H; this.dpr = dpr;
  }

  buildPanel() {
    const m = this.m;
    const pb = (label, cls, key, title) => {
      const b = h('button', { class: 'pb ' + cls, title }, h('span', {}, label));
      const down = (e) => { e.preventDefault(); m.btn[key] = true; b.classList.add('pressed'); };
      const up = () => { m.btn[key] = false; b.classList.remove('pressed'); };
      b.addEventListener('pointerdown', down);
      b.addEventListener('pointerup', up);
      b.addEventListener('pointerleave', up);
      return b;
    };
    this.lampRun = h('div', { class: 'lamp green' });
    this.lampAlarm = h('div', { class: 'lamp red' });
    this.buzzer = h('div', { class: 'buzzer' }, '🔔');
    const estop = h('button', { class: 'estop', title: '非常停止（クリックでロック／解除）' }, '非常\n停止');
    estop.onclick = () => { m.btn.estop = !m.btn.estop; estop.classList.toggle('pressed', m.btn.estop); };
    const sel = h('button', { class: 'selector', title: '自動/手動セレクタ (X8)' }, '自動');
    sel.onclick = () => { m.btn.auto = !m.btn.auto; sel.textContent = m.btn.auto ? '自動' : '手動'; sel.classList.toggle('manual', !m.btn.auto); };
    const add = h('button', { class: 'btn small' }, 'ワーク投入');
    add.onclick = () => m.addWork();
    const auto = h('input', { type: 'checkbox', checked: m.autoSupply });
    auto.onchange = () => { m.autoSupply = auto.checked; };
    const clr = h('button', { class: 'btn small' }, 'ワーク全撤去');
    clr.onclick = () => { m.works = []; m.count.ok = 0; m.count.over = 0; };

    this.root.appendChild(h('div', { class: 'op-panel' },
      h('div', { class: 'op-group' }, h('label', {}, '運転 X0'), pb('運転', 'green', 'start', '運転押ボタン X0')),
      h('div', { class: 'op-group' }, h('label', {}, '停止 X1'), pb('停止', 'red', 'stop', '停止押ボタン X1（b接点）')),
      h('div', { class: 'op-group' }, h('label', {}, 'リセット X9'), pb('ﾘｾｯﾄ', 'blue', 'reset', 'リセット押ボタン X9')),
      h('div', { class: 'op-group' }, h('label', {}, 'SS X8'), sel),
      h('div', { class: 'op-group' }, h('label', {}, '非常停止 X2'), estop),
      h('div', { class: 'op-group' }, h('label', {}, '運転灯 Y22'), this.lampRun),
      h('div', { class: 'op-group' }, h('label', {}, '異常灯 Y23'), this.lampAlarm),
      h('div', { class: 'op-group' }, h('label', {}, 'BZ Y25'), this.buzzer),
    ));
    this.root.appendChild(h('div', { class: 'op-row' }, add, h('label', { class: 'chk' }, auto, ' 自動供給'), clr));

    // 講師用: 故障注入
    const fbox = h('div', { class: 'fault-box hidden' });
    for (const [k, label] of Object.entries(FAULTS)) {
      const c = h('input', { type: 'checkbox' });
      c.dataset.k = k;
      c.onchange = () => {
        const f = { ...this.w.faults };
        if (c.checked) f[k] = true; else delete f[k];
        this.w.setFaults(f);
      };
      fbox.appendChild(h('label', { class: 'chk' }, c, ' ' + label));
    }
    this.faultBox = fbox;
    const tg = h('button', { class: 'link' }, '講師モード：故障を仕込む ▼');
    tg.onclick = () => { fbox.classList.toggle('hidden'); this.syncFaultBox(); };
    this.root.appendChild(tg);
    this.root.appendChild(fbox);
  }

  syncFaultBox() {
    for (const c of this.faultBox.querySelectorAll('input')) c.checked = !!this.w.faults[c.dataset.k];
  }

  draw() {
    const { m } = this;
    const ctx = this.canvas.getContext('2d');
    const X = this.getInputs();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.W, this.H);
    ctx.fillStyle = '#eef1f4'; ctx.fillRect(0, 0, this.W, this.H);
    const x0 = 40, L = 360, y0 = 95, bw = 46;
    const px = (x) => x0 + x * L;

    // シュート（押出し先）
    ctx.fillStyle = '#d9e4d0'; ctx.fillRect(px(GEOM.pusherX) - 26, 12, 52, y0 - 16);
    ctx.fillStyle = '#4b6b3a'; ctx.font = '11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('良品シュート', px(GEOM.pusherX), 26);
    ctx.fillText(`OK ${m.count.ok}`, px(GEOM.pusherX), 40);

    // コンベア
    ctx.fillStyle = '#3b3f45'; ctx.fillRect(x0, y0, L, bw);
    ctx.strokeStyle = '#55606b'; ctx.lineWidth = 2;
    const step = 18, off = (m.belt * L) % step;
    for (let x = x0 + off; x < x0 + L; x += step) { ctx.beginPath(); ctx.moveTo(x, y0 + 3); ctx.lineTo(x, y0 + bw - 3); ctx.stroke(); }
    ctx.fillStyle = '#8a939c'; ctx.fillRect(x0 - 6, y0 - 5, L + 12, 5); ctx.fillRect(x0 - 6, y0 + bw, L + 12, 5);
    // 終端
    ctx.fillStyle = '#c94'; ctx.fillRect(px(1) + 6, y0 - 8, 14, bw + 16);
    ctx.fillStyle = '#933'; ctx.save(); ctx.translate(px(1) + 28, y0 + bw / 2); ctx.rotate(Math.PI / 2);
    ctx.fillText(`流出 ${m.count.over}`, 0, 0); ctx.restore();

    // モータ・インバータ
    ctx.fillStyle = m.convRunning ? '#2a7' : '#678';
    ctx.fillRect(4, y0 + 6, 30, 34);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 12px sans-serif'; ctx.fillText('M1', 19, y0 + 27);
    ctx.font = '10px monospace'; ctx.fillStyle = '#123';
    const inv = this.w.invAlarm ? 'E.OC1' : (m.convRunning ? '60.00' : '0.00');
    ctx.fillStyle = '#111'; ctx.fillRect(2, y0 + bw + 14, 44, 16);
    ctx.fillStyle = this.w.invAlarm ? '#f44' : '#3f6'; ctx.fillText(inv, 24, y0 + bw + 26);
    ctx.fillStyle = '#456'; ctx.font = '9px sans-serif'; ctx.fillText('INV', 24, y0 + bw + 40);

    // ワーク
    for (const w of m.works) {
      const cx = px(w.x), cy = y0 + bw / 2 - w.y * 100;
      const s = GEOM.workW * L;
      ctx.fillStyle = w.state === 'fall' ? '#c55' : '#e8a33c';
      ctx.strokeStyle = '#8a5a12'; ctx.lineWidth = 1.5;
      ctx.fillRect(cx - s / 2, cy - s / 2, s, s); ctx.strokeRect(cx - s / 2, cy - s / 2, s, s);
    }

    // センサ（光電）
    const sensor = (x, on, label) => {
      const cx = px(x);
      ctx.strokeStyle = on ? 'rgba(255,40,40,.9)' : 'rgba(255,80,80,.35)'; ctx.lineWidth = on ? 2 : 1;
      ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(cx, y0 - 10); ctx.lineTo(cx, y0 + bw + 10); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#334'; ctx.fillRect(cx - 7, y0 + bw + 8, 14, 12); ctx.fillRect(cx - 7, y0 - 20, 14, 12);
      ctx.fillStyle = on ? '#ffb000' : '#553'; ctx.beginPath(); ctx.arc(cx, y0 + bw + 14, 3, 0, 7); ctx.fill();
      ctx.fillStyle = '#223'; ctx.font = '10px sans-serif'; ctx.fillText(label, cx, y0 + bw + 32);
    };
    sensor(GEOM.ph2X, X.XA, 'PH2(XA)');
    sensor(GEOM.ph1X, X.X3, '');

    // シリンダ（手前側から奥へ押す）
    const cx = px(GEOM.pusherX), cylY = y0 + bw + 66;
    ctx.fillStyle = '#9aa6b2'; ctx.fillRect(cx - 9, cylY, 18, 70);
    const rodLen = 22 + m.cyl * 75;
    ctx.fillStyle = '#cfd6dc'; ctx.fillRect(cx - 3, cylY - rodLen, 6, rodLen);
    ctx.fillStyle = '#555'; ctx.fillRect(cx - 18, cylY - rodLen - 5, 36, 6);
    const sw = (y, on, label) => {
      ctx.fillStyle = '#222'; ctx.fillRect(cx + 9, y, 8, 12);
      ctx.fillStyle = on ? '#f33' : '#511'; ctx.fillRect(cx + 11, y + 3, 4, 4);
      ctx.fillStyle = '#223'; ctx.textAlign = 'left'; ctx.fillText(label, cx + 20, y + 10); ctx.textAlign = 'center';
    };
    sw(cylY + 4, X.X4, 'SW1 前進端 X4');
    sw(cylY + 52, X.X5, 'SW2 後退端 X5');
    ctx.textAlign = 'left'; ctx.fillStyle = '#223';
    ctx.fillText('PH1(X3)', cx + 12, y0 + bw + 32);
    ctx.fillText('SOL1(Y21)', cx - 74, cylY + 30);
    ctx.textAlign = 'center';

    // ポンプ
    ctx.fillStyle = m.pumpRunning ? '#3a8ed8' : '#89a';
    ctx.beginPath(); ctx.arc(this.W - 26, 30, 16, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = 'bold 10px sans-serif'; ctx.fillText('P', this.W - 26, 34);
    ctx.fillStyle = '#223'; ctx.font = '9px sans-serif'; ctx.fillText('ポンプ', this.W - 26, 58);
    if (this.w.thrTrip) { ctx.fillStyle = '#d22'; ctx.fillText('THR!', this.W - 26, 70); }

    this.lampRun.classList.toggle('on', m.lamps.run);
    this.lampAlarm.classList.toggle('on', m.lamps.alarm);
    this.buzzer.classList.toggle('on', m.lamps.buzzer);
  }
}
