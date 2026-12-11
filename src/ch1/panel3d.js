// 第1章：制御盤と模擬装置の3D表示（Three.js）
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GEOM } from '../sim/machine.js';
import { TP } from './hw.js';

const PXM = 2400; // テクスチャ解像度（px/m）
const Z0 = -0.14; // 取付板の前面

export class Panel3D {
  constructor(container, hw, cb = {}) {
    this.hw = hw; this.cb = cb;
    this.container = container;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#dfe6ec');
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.02, 50);
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.12;
    this.controls.minDistance = 0.15; this.controls.maxDistance = 6;
    this.controls.maxPolarAngle = Math.PI * 0.52;
    this.pickables = []; this.faces = []; this.tps = []; this.mats = {};
    this.testerMode = false;
    this.workMeshes = new Map();

    const hemi = new THREE.HemisphereLight('#ffffff', '#8a8f94', 1.6);
    this.scene.add(hemi);
    const dir = new THREE.DirectionalLight('#ffffff', 1.6);
    dir.position.set(1.5, 3, 2.5);
    this.scene.add(dir);
    const fill = new THREE.DirectionalLight('#ffffff', 0.6);
    fill.position.set(-2, 1.5, 1.5);
    this.scene.add(fill);

    this.build();
    this.setView('all', true);

    this.ray = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    const el = this.renderer.domElement;
    let downAt = null;
    el.addEventListener('pointerdown', (e) => { downAt = [e.clientX, e.clientY]; });
    el.addEventListener('pointerup', (e) => {
      if (!downAt) return;
      const moved = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]);
      downAt = null;
      if (moved < 5) this.pick(e);
    });
    // テスター中の右クリック＝黒プローブ（ブラウザのメニューは出さない）
    el.addEventListener('contextmenu', (e) => { if (this.testerMode) e.preventDefault(); });
    el.addEventListener('pointerleave', () => { this.hoverTp = null; this.tip.classList.add('hidden'); });
    el.addEventListener('pointermove', (e) => this.hover(e));
    this.tip = document.createElement('div');
    this.tip.className = 'tp-tip hidden';
    container.appendChild(this.tip);

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(container);
    this.resize();
  }

  dispose() {
    this.ro.disconnect();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }

  resize() {
    const w = this.container.clientWidth, h = this.container.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  mat(color, o = {}) {
    const k = color + JSON.stringify(o);
    if (!this.mats[k]) this.mats[k] = new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0.05, ...o });
    return this.mats[k];
  }

  box(w, h, d, color, x, y, z, parent = this.scene, o) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), this.mat(color, o));
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  cyl(r, len, color, x, y, z, parent = this.scene, axis = 'y', o) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 24), this.mat(color, o));
    m.position.set(x, y, z);
    if (axis === 'x') m.rotation.z = Math.PI / 2;
    if (axis === 'z') m.rotation.x = Math.PI / 2;
    parent.add(m);
    return m;
  }

  // 取付板上の部品（中心x,y・奥行d）
  onPlate(id, w, h, d, x, y, color) {
    const g = new THREE.Group();
    g.position.set(x, y, Z0 + d / 2);
    this.scene.add(g);
    this.box(w, h, d, color, 0, 0, 0, g);
    g.userData = { comp: id, w, h, d };
    if (id) this.pickables.push(g);
    return g;
  }

  // 前面のキャンバス描画面
  face(parent, w, h, x, y, z, draw, key, rotY = 0) {
    const cw = Math.min(1024, Math.round(w * PXM)), ch = Math.min(1024, Math.round(h * PXM));
    const canvas = document.createElement('canvas');
    canvas.width = cw; canvas.height = ch;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 }));
    m.position.set(x, y, z);
    m.rotation.y = rotY;
    parent.add(m);
    const f = { canvas, tex, draw, key: key || (() => 'static'), last: null, w: cw, h: ch };
    this.faces.push(f);
    return m;
  }

  tp(id, parent, x, y, z) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.0055, 12, 8), new THREE.MeshStandardMaterial({ color: '#d9b43c', metalness: 0.6, roughness: 0.3, emissive: '#000' }));
    m.position.set(x, y, z);
    m.userData.tp = id;
    m.visible = false;
    parent.add(m);
    this.tps.push(m);
    return m;
  }

  label(parent, text, w, h, x, y, z, opts = {}) {
    return this.face(parent, w, h, x, y, z, (c, W, H) => {
      c.fillStyle = opts.bg || '#ffffff'; c.fillRect(0, 0, W, H);
      c.fillStyle = opts.color || '#111'; c.font = `bold ${Math.round(H * 0.6)}px sans-serif`;
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, W / 2, H / 2);
    });
  }

  // ===================== 組み立て =====================
  build() {
    const S = this.scene;
    // 床
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), this.mat('#c9ced2'));
    floor.rotation.x = -Math.PI / 2; S.add(floor);
    const grid = new THREE.GridHelper(12, 24, '#b5bbc0', '#b5bbc0'); grid.position.y = 0.001; S.add(grid);

    this.buildCabinet();
    this.buildPanelParts();
    this.buildField();
    this.buildOpBox();
    this.buildCables();
  }

  buildCabinet() {
    const C = '#d6d8d2';
    const g = new THREE.Group(); this.scene.add(g);
    this.box(0.92, 0.3, 0.38, '#5d6166', 0, 0.15, 0, g);            // チャンネルベース
    this.box(0.92, 1.45, 0.02, C, 0, 1.025, -0.17, g);               // 背面
    this.box(0.02, 1.45, 0.36, C, -0.45, 1.025, 0, g);               // 左側
    this.box(0.02, 1.45, 0.36, C, 0.45, 1.025, 0, g);                // 右側
    this.box(0.92, 0.02, 0.36, C, 0, 1.75, 0, g);                    // 天板
    this.box(0.92, 0.02, 0.36, C, 0, 0.3, 0, g);                     // 底板
    this.box(0.84, 1.36, 0.012, '#ece8dc', 0, 1.03, Z0 - 0.006, g);   // 取付板
    // 扉（左ヒンジで開いている）
    const pivot = new THREE.Group(); pivot.position.set(-0.46, 1.025, 0.18); pivot.rotation.y = -1.95; this.scene.add(pivot);
    this.box(0.92, 1.45, 0.025, C, 0.46, 0, 0, pivot);
    this.box(0.25, 0.32, 0.03, '#b9a77a', 0.46, 0.2, -0.025, pivot);   // 図面ポケット
    this.label(pivot, '図面', 0.1, 0.04, 0.46, 0.25, -0.041, { bg: '#b9a77a' }).rotation.y = Math.PI;
    this.box(0.03, 0.12, 0.03, '#333', 0.86, 0, 0.025, pivot);        // ハンドル
    // 銘板
    this.label(this.scene, '制御盤  CP-01（トレーニング用）', 0.4, 0.035, 0, 1.79, 0.172, { bg: '#f4f4f0' });
    // ダクト
    const duct = (w, h, x, y) => { const m = this.onPlate('duct', w, h, 0.07, x, y, '#a9aeb3'); return m; };
    duct(0.8, 0.055, 0, 1.445);
    duct(0.8, 0.055, 0, 1.155);
    duct(0.8, 0.055, 0, 0.78);
    duct(0.05, 0.6, -0.39, 0.6 + 0.48);
    duct(0.05, 0.6, 0.39, 0.6 + 0.48);
  }

  buildPanelParts() {
    const hw = this.hw;
    // ---------- ELB ----------
    {
      const g = this.onPlate('elb', 0.1, 0.13, 0.075, -0.29, 1.565, '#3b3e43');
      const fz = 0.0385;
      this.face(g, 0.096, 0.1, 0, 0, fz, (c, W, H) => {
        c.fillStyle = '#3b3e43'; c.fillRect(0, 0, W, H);
        c.fillStyle = '#eee'; c.font = `bold ${H * 0.09}px sans-serif`; c.textAlign = 'center';
        c.fillText('ELB 3P 30A', W / 2, H * 0.12); c.fillText('30mA', W / 2, H * 0.22);
        c.fillStyle = '#222'; c.fillRect(W * 0.35, H * 0.3, W * 0.3, H * 0.55);
        const pos = hw.elb ? 0.32 : 0.68;
        c.fillStyle = '#f2f2f2'; c.fillRect(W * 0.37, H * pos, W * 0.26, H * 0.18);
        c.fillStyle = hw.elb ? '#d22' : '#2a2';
        c.font = `bold ${H * 0.08}px sans-serif`;
        c.fillText(hw.elb ? 'ON' : 'OFF', W * 0.82, H * 0.6);
        c.fillStyle = '#e8c900'; c.beginPath(); c.arc(W * 0.16, H * 0.6, W * 0.06, 0, 7); c.fill();
        c.fillStyle = '#eee'; c.font = `${H * 0.06}px sans-serif`; c.fillText('TEST', W * 0.16, H * 0.72);
      }, () => 'e' + hw.elb);
      ['R0', 'S0', 'T0'].forEach((p, i) => this.tp('ELB_' + p, g, -0.03 + i * 0.03, 0.058, fz + 0.004));
      ['R1', 'S1', 'T1'].forEach((p, i) => this.tp('ELB_' + p, g, -0.03 + i * 0.03, -0.058, fz + 0.004));
    }
    // ---------- CP ----------
    const cp = (id, x, w, poles, label, get) => {
      const g = this.onPlate(id, w, 0.095, 0.07, x, 1.565, '#f0f0ee');
      this.face(g, w * 0.96, 0.07, 0, 0, 0.0355, (c, W, H) => {
        c.fillStyle = '#f0f0ee'; c.fillRect(0, 0, W, H);
        c.fillStyle = '#333'; c.font = `bold ${Math.min(W * 0.28, H * 0.11)}px sans-serif`; c.textAlign = 'center';
        c.fillText(label, W / 2, H * 0.12);
        const on = get();
        for (let i = 0; i < poles; i++) {
          const cx = (i + 0.5) * W / poles;
          c.fillStyle = '#555'; c.fillRect(cx - W / poles * 0.25, H * 0.25, W / poles * 0.5, H * 0.55);
          c.fillStyle = on ? '#2f2f2f' : '#c33';
          c.fillRect(cx - W / poles * 0.3, on ? H * 0.25 : H * 0.6, W / poles * 0.6, H * 0.2);
        }
        c.fillStyle = on ? '#333' : '#c00'; c.font = `bold ${Math.min(W * 0.25, H * 0.1)}px sans-serif`;
        c.fillText(on ? 'ON' : (id === 'cp2' && hw.faults.sensorShort !== undefined && !on ? 'TRIP' : 'OFF'), W / 2, H * 0.95);
      }, () => id + get());
      return g;
    };
    { const g = cp('cp1', -0.19, 0.036, 2, 'CP1', () => hw.cp1); this.tp('CP1_1', g, -0.009, -0.052, 0.04); this.tp('CP1_2', g, 0.009, -0.052, 0.04); }
    { const g = cp('cp2', -0.152, 0.02, 1, 'CP2', () => hw.cp2); this.tp('CP2_1', g, 0, 0.052, 0.04); this.tp('CP2_2', g, 0, -0.052, 0.04); }
    { const g = cp('cp3', -0.1, 0.054, 3, 'CP3', () => hw.cp3); ['R', 'S', 'T'].forEach((p, i) => this.tp('CP3_' + p, g, -0.018 + i * 0.018, -0.052, 0.04)); }
    // ---------- ノイズフィルタ ----------
    { const g = this.onPlate('nf', 0.07, 0.06, 0.045, 0.02, 1.565, '#c0c4c8'); this.label(g, 'NOISE FILTER', 0.06, 0.014, 0, 0, 0.0231, { bg: '#c0c4c8' }); }
    // ---------- 24V電源 ----------
    {
      const g = this.onPlate('ps', 0.1, 0.12, 0.1, 0.2, 1.565, '#b9bec3');
      this.face(g, 0.096, 0.115, 0, 0, 0.0505, (c, W, H) => {
        c.fillStyle = '#b9bec3'; c.fillRect(0, 0, W, H);
        for (let i = 0; i < 8; i++) { c.fillStyle = '#9aa0a6'; c.fillRect(W * 0.08, H * (0.08 + i * 0.05), W * 0.84, H * 0.02); }
        c.fillStyle = '#222'; c.font = `bold ${H * 0.08}px sans-serif`; c.textAlign = 'center';
        c.fillText('POWER SUPPLY', W / 2, H * 0.55); c.fillText('DC24V 5A', W / 2, H * 0.64);
        const on = hw.state ? hw.state.dc > 0 : true;
        c.fillStyle = on ? '#3f3' : '#232'; c.beginPath(); c.arc(W * 0.85, H * 0.72, W * 0.035, 0, 7); c.fill();
        c.fillStyle = '#222'; c.font = `${H * 0.05}px sans-serif`; c.fillText('DC ON', W * 0.85, H * 0.79);
        c.fillStyle = '#e9e9e9'; c.fillRect(W * 0.04, H * 0.84, W * 0.92, H * 0.14);
        c.fillStyle = '#333'; c.font = `bold ${H * 0.05}px sans-serif`;
        ['L', 'N', '⏚', '+V', '+V', '−V', '−V'].forEach((t, i) => c.fillText(t, W * (0.1 + i * 0.13), H * 0.875));
      }, () => 'ps' + (hw.state ? hw.state.dc : 0));
      const yT = -0.048, z = 0.054;
      this.tp('PS_L', g, -0.038, yT, z); this.tp('PS_N', g, -0.025, yT, z);
      this.tp('PS_P', g, 0.014, yT, z); this.tp('PS_M', g, 0.04, yT, z);
    }
    // ---------- PLC ----------
    {
      this.box(0.25, 0.125, 0.012, '#4a4f55', -0.255, 1.29, Z0 + 0.006);
      const unit = (id, x, w, draw, key) => {
        const g = this.onPlate(id, w, 0.11, 0.095, x, 1.29, '#3f4247');
        this.face(g, w * 0.96, 0.106, 0, 0, 0.0478, draw, key);
        return g;
      };
      unit('plcpsu', -0.352, 0.046, (c, W, H) => {
        c.fillStyle = '#3f4247'; c.fillRect(0, 0, W, H);
        c.fillStyle = '#ddd'; c.font = `bold ${W * 0.16}px sans-serif`; c.textAlign = 'center'; c.fillText('POWER', W / 2, H * 0.1);
        const on = hw.state ? hw.state.plcPower : true;
        c.fillStyle = on ? '#3f3' : '#232'; c.fillRect(W * 0.4, H * 0.14, W * 0.2, H * 0.03);
        c.fillStyle = '#888'; c.fillRect(W * 0.15, H * 0.6, W * 0.7, H * 0.3);
        c.fillStyle = '#ddd'; c.font = `${W * 0.12}px sans-serif`; c.fillText('AC100-240V', W / 2, H * 0.55);
      }, () => 'p' + (hw.state && hw.state.plcPower));
      unit('cpu', -0.302, 0.05, (c, W, H) => {
        const s = hw.state || {};
        c.fillStyle = '#3f4247'; c.fillRect(0, 0, W, H);
        c.fillStyle = '#ddd'; c.font = `bold ${W * 0.16}px sans-serif`; c.textAlign = 'left';
        const led = (y, on, col, t) => { c.fillStyle = on ? col : '#2a2a2a'; c.fillRect(W * 0.12, H * y, W * 0.18, H * 0.025); c.fillStyle = '#ddd'; c.font = `${W * 0.13}px sans-serif`; c.fillText(t, W * 0.36, H * (y + 0.025)); };
        c.fillText('CPU', W * 0.12, H * 0.08);
        led(0.12, s.plcPower, '#3f3', 'READY');
        led(0.18, s.plcRun, '#3f3', 'RUN');
        led(0.24, false, '#f33', 'ERROR');
        c.fillStyle = '#222'; c.fillRect(W * 0.12, H * 0.34, W * 0.36, H * 0.12);
        c.fillStyle = '#ccc'; c.fillRect(W * 0.15, hw.plcSwitch === 'RUN' ? H * 0.35 : H * 0.4, W * 0.3, H * 0.05);
        c.fillStyle = '#ddd'; c.font = `${W * 0.12}px sans-serif`; c.textAlign = 'left'; c.fillText('RUN', W * 0.54, H * 0.38); c.fillText('STOP', W * 0.54, H * 0.45);
        c.fillStyle = '#111'; c.fillRect(W * 0.3, H * 0.55, W * 0.4, H * 0.06); c.fillRect(W * 0.25, H * 0.68, W * 0.5, H * 0.1);
        c.fillStyle = '#ddd'; c.fillText('USB', W * 0.3, H * 0.65); c.fillText('LAN', W * 0.3, H * 0.83);
      }, () => 'c' + JSON.stringify([hw.state && hw.state.plcRun, hw.state && hw.state.plcPower, hw.plcSwitch]));
      const ioDraw = (title, names, get) => (c, W, H) => {
        c.fillStyle = '#3f4247'; c.fillRect(0, 0, W, H);
        c.fillStyle = '#ddd'; c.font = `bold ${W * 0.14}px sans-serif`; c.textAlign = 'center'; c.fillText(title, W / 2, H * 0.08);
        for (let i = 0; i < 16; i++) {
          const col = i % 4, row = Math.floor(i / 4);
          const x = W * (0.16 + col * 0.23), y = H * (0.13 + row * 0.055);
          const on = get(i);
          c.fillStyle = on ? '#ff8c1a' : '#2b2b2b'; c.fillRect(x - W * 0.07, y, W * 0.14, H * 0.03);
          c.fillStyle = '#ccc'; c.font = `${W * 0.09}px sans-serif`; c.fillText(i.toString(16).toUpperCase(), x, y + H * 0.05);
        }
        c.fillStyle = '#dcdcdc'; c.fillRect(W * 0.08, H * 0.4, W * 0.84, H * 0.58);
        c.fillStyle = '#222'; c.font = `${W * 0.1}px sans-serif`; c.textAlign = 'left';
        names.forEach((n, i) => c.fillText(n, W * 0.12, H * (0.45 + i * 0.058)));
      };
      const xin = ['X0', 'X1', 'X2', 'X3', 'X4', 'X5', 'X6', 'X7', 'X8', 'X9', 'XA'];
      const gi = unit('plcin', -0.25, 0.048, ioDraw('IN X', ['COM', 'X0', 'X1', 'X2', 'X3', 'X4', 'X5', 'X6', 'X7'], (i) => hw.state && hw.state.X[xin[i]]),
        () => 'i' + (hw.state ? xin.map((k) => hw.state.X[k] ? 1 : 0).join('') : ''));
      ['IN_COM', 'IN_X0', 'IN_X1', 'IN_X2', 'IN_X3', 'IN_X4', 'IN_X5', 'IN_X6', 'IN_X7'].forEach((id, i) => this.tp(id, gi, 0.012, 0.053 - 0.106 * (0.445 + i * 0.058), 0.0505));
      const yo = ['Y20', 'Y21', 'Y22', 'Y23', 'Y24', 'Y25'];
      const go = unit('plcout', -0.2, 0.048, ioDraw('OUT Y', ['COM', 'Y20', 'Y21', 'Y22', 'Y23', 'Y24', 'Y25'], (i) => hw.state && i < 6 && hw.state.Yint[yo[i]]),
        () => 'o' + (hw.state ? yo.map((k) => hw.state.Yint[k] ? 1 : 0).join('') : ''));
      ['OUT_COM', 'OUT_Y20', 'OUT_Y21', 'OUT_Y22', 'OUT_Y23', 'OUT_Y24', 'OUT_Y25'].forEach((id, i) => this.tp(id, go, 0.012, 0.053 - 0.106 * (0.445 + i * 0.058), 0.0505));
    }
    // ---------- ヒューズ ----------
    {
      const g = this.onPlate('f1', 0.02, 0.065, 0.06, -0.135, 1.29, '#2d2f33');
      this.label(g, 'F1', 0.016, 0.012, 0, 0.012, 0.0305, { bg: '#2d2f33', color: '#fff' });
      this.tp('F1_1', g, 0, 0.027, 0.032); this.tp('F1_2', g, 0, -0.027, 0.032);
    }
    // ---------- リレー ----------
    const relay = (id, x, a1, a2, getLed, getOn) => {
      const g = this.onPlate(id, 0.03, 0.075, 0.03, x, 1.29, '#222');
      const body = this.box(0.024, 0.04, 0.035, '#c9d6e3', 0, 0.006, 0.032, g, { transparent: true, opacity: 0.85 });
      body.userData.noPick = true;
      this.face(g, 0.022, 0.036, 0, 0.006, 0.0502, (c, W, H) => {
        c.fillStyle = '#c9d6e3'; c.fillRect(0, 0, W, H);
        c.fillStyle = '#334'; c.font = `bold ${W * 0.2}px sans-serif`; c.textAlign = 'center'; c.fillText(id.toUpperCase(), W / 2, H * 0.18);
        c.fillStyle = getLed() ? '#ff3b2f' : '#5a2020'; c.beginPath(); c.arc(W * 0.5, H * 0.35, W * 0.1, 0, 7); c.fill();
        c.fillStyle = '#fff'; c.fillRect(W * 0.25, H * 0.55, W * 0.5, H * 0.3);
        c.fillStyle = '#e07b00'; c.fillRect(W * 0.3, getOn() ? H * 0.7 : H * 0.58, W * 0.4, H * 0.1);
        c.fillStyle = '#334'; c.font = `${W * 0.13}px sans-serif`; c.fillText('動作表示', W / 2, H * 0.97);
      }, () => id + getLed() + getOn());
      this.tp(a1, g, -0.008, 0.033, 0.017); this.tp(a2, g, -0.008, -0.033, 0.017);
      return g;
    };
    relay('cr1', -0.095, 'CR1_A1', 'CR1_A2', () => hw.state && hw.state.cr1Led, () => hw.state && hw.state.cr1);
    relay('cr2', -0.06, 'CR2_A1', 'CR2_A2', () => hw.state && hw.state.cr2, () => hw.state && hw.state.cr2);
    // ---------- MC / THR ----------
    {
      const g = this.onPlate('mc', 0.05, 0.072, 0.085, 0.02, 1.31, '#e8e8e4');
      this.face(g, 0.046, 0.068, 0, 0, 0.0428, (c, W, H) => {
        c.fillStyle = '#e8e8e4'; c.fillRect(0, 0, W, H);
        c.fillStyle = '#333'; c.font = `bold ${W * 0.15}px sans-serif`; c.textAlign = 'center'; c.fillText('MC1', W / 2, H * 0.16);
        const on = hw.state && hw.state.mc;
        c.fillStyle = '#999'; c.fillRect(W * 0.3, H * 0.35, W * 0.4, H * 0.35);
        c.fillStyle = on ? '#444' : '#fafafa'; c.fillRect(W * 0.34, on ? H * 0.5 : H * 0.38, W * 0.32, H * 0.15);
        c.fillStyle = '#333'; c.font = `${W * 0.1}px sans-serif`; c.fillText('A1      A2', W / 2, H * 0.92);
      }, () => 'mc' + (hw.state && hw.state.mc));
      this.tp('MC_A1', g, -0.016, 0.031, 0.045); this.tp('MC_A2', g, 0.016, 0.031, 0.045);
      const t = this.onPlate('thr', 0.05, 0.04, 0.07, 0.02, 1.25, '#d9d9d4');
      this.face(t, 0.046, 0.036, 0, 0, 0.0355, (c, W, H) => {
        c.fillStyle = '#d9d9d4'; c.fillRect(0, 0, W, H);
        c.fillStyle = '#333'; c.font = `bold ${W * 0.13}px sans-serif`; c.textAlign = 'center'; c.fillText('THR', W * 0.25, H * 0.22);
        c.fillStyle = '#1d5fd1'; c.beginPath(); c.arc(W * 0.75, H * 0.5, W * 0.1, 0, 7); c.fill();
        c.fillStyle = '#333'; c.font = `${W * 0.09}px sans-serif`; c.fillText('RESET', W * 0.75, H * 0.8);
        c.fillStyle = hw.thrTrip ? '#ff7a00' : '#777'; c.fillRect(W * 0.12, H * 0.45, W * 0.3, H * 0.2);
        c.fillStyle = '#333'; c.fillText(hw.thrTrip ? 'TRIP' : '', W * 0.27, H * 0.85);
      }, () => 'thr' + hw.thrTrip);
      this.tp('THR_95', t, -0.016, -0.018, 0.036); this.tp('THR_96', t, -0.004, -0.018, 0.036);
    }
    // ---------- TB2 ----------
    {
      const g = this.onPlate('tb2', 0.16, 0.05, 0.045, 0.23, 1.29, '#d8d8d0');
      this.face(g, 0.156, 0.046, 0, 0, 0.0231, (c, W, H) => {
        c.fillStyle = '#d8d8d0'; c.fillRect(0, 0, W, H);
        c.strokeStyle = '#888'; c.font = `bold ${H * 0.22}px sans-serif`; c.textAlign = 'center'; c.fillStyle = '#333';
        ['U1', 'V1', 'W1', 'U2', 'V2', 'W2'].forEach((t, i) => { const x = W * (i + 0.5) / 6; c.strokeRect(x - W / 13, H * 0.1, W / 6.5, H * 0.8); c.fillText(t, x, H * 0.8); c.fillStyle = '#999'; c.beginPath(); c.arc(x, H * 0.38, H * 0.14, 0, 7); c.fill(); c.fillStyle = '#333'; });
      });
      this.label(this.scene, 'TB2（動力）', 0.06, 0.012, 0.23, 1.327, Z0 + 0.046, { bg: '#ece8dc' });
    }
    // ---------- インバータ ----------
    {
      const g = this.onPlate('inv', 0.15, 0.24, 0.13, -0.24, 0.96, '#e8e9ea');
      this.face(g, 0.146, 0.236, 0, 0, 0.0652, (c, W, H) => {
        c.fillStyle = '#e8e9ea'; c.fillRect(0, 0, W, H);
        c.fillStyle = '#3a4048'; c.fillRect(W * 0.1, H * 0.06, W * 0.8, H * 0.38);
        c.fillStyle = '#ccc'; c.font = `bold ${H * 0.04}px sans-serif`; c.textAlign = 'center'; c.fillText('INVERTER  2.2kW  3φ200V', W / 2, H * 0.1);
        c.fillStyle = '#111'; c.fillRect(W * 0.18, H * 0.13, W * 0.64, H * 0.11);
        const s = hw.state || {};
        const txt = hw.invAlarm ? hw.invCode : (s.invPower ? (s.invRun ? '60.00' : '0.00') : '');
        c.fillStyle = hw.invAlarm ? '#ff3b30' : '#4cff6a'; c.font = `bold ${H * 0.085}px monospace`; c.fillText(txt, W / 2, H * 0.215);
        const led = (x, on, col, t) => { c.fillStyle = on ? col : '#333'; c.beginPath(); c.arc(W * x, H * 0.29, W * 0.025, 0, 7); c.fill(); c.fillStyle = '#ccc'; c.font = `${H * 0.03}px sans-serif`; c.fillText(t, W * x, H * 0.33); };
        led(0.25, s.invRun, '#4cff6a', 'RUN'); led(0.5, s.invPower, '#4cff6a', 'Hz'); led(0.75, hw.invAlarm, '#ff3b30', 'ALM');
        c.fillStyle = '#20262c'; c.fillRect(W * 0.2, H * 0.36, W * 0.22, H * 0.06); c.fillRect(W * 0.58, H * 0.36, W * 0.22, H * 0.06);
        c.fillStyle = '#ddd'; c.font = `${H * 0.025}px sans-serif`; c.fillText('RUN', W * 0.31, H * 0.4); c.fillText('STOP/RESET', W * 0.69, H * 0.4);
        // 充電ランプ
        c.fillStyle = s.invPower ? '#ff5a3c' : '#552'; c.beginPath(); c.arc(W * 0.88, H * 0.5, W * 0.02, 0, 7); c.fill();
        c.fillStyle = '#333'; c.font = `${H * 0.025}px sans-serif`; c.fillText('CHARGE', W * 0.88, H * 0.54);
        // 端子カバー
        c.fillStyle = '#d3d5d8'; c.fillRect(W * 0.05, H * 0.62, W * 0.9, H * 0.35);
        c.fillStyle = '#333'; c.font = `bold ${H * 0.03}px sans-serif`;
        ['R/L1', 'S/L2', 'T/L3', 'U', 'V', 'W'].forEach((t, i) => c.fillText(t, W * (0.12 + i * 0.13), H * 0.71));
        ['STF', 'SD', 'A', 'C'].forEach((t, i) => c.fillText(t, W * (0.2 + i * 0.15), H * 0.89));
      }, () => 'inv' + JSON.stringify([hw.invAlarm, hw.invCode, hw.state && hw.state.invRun, hw.state && hw.state.invPower]));
      const yP = 0.236 * (0.5 - 0.66), yC = 0.236 * (0.5 - 0.84), z = 0.067;
      ['INV_R', 'INV_S', 'INV_T', 'INV_U', 'INV_V', 'INV_W'].forEach((id, i) => this.tp(id, g, 0.146 * (0.12 + i * 0.13 - 0.5), yP, z));
      this.tp('INV_STF', g, 0.146 * (0.2 - 0.5), yC, z); this.tp('INV_SD', g, 0.146 * (0.35 - 0.5), yC, z);
    }
    // ---------- TB1 ----------
    {
      const labels = ['+24V', '0V', 'X0', 'X1', 'X2', '茶', '青', '黒X3', 'X5', 'SOL+', 'SOL−'];
      const n = labels.length, w = 0.03;
      const g = this.onPlate('tb1', n * w + 0.01, 0.07, 0.045, 0.13, 0.97, '#cfcfc6');
      this.face(g, n * w + 0.006, 0.066, 0, 0, 0.0231, (c, W, H) => {
        c.fillStyle = '#cfcfc6'; c.fillRect(0, 0, W, H);
        labels.forEach((t, i) => {
          const x = W * (i + 0.5) / n;
          c.fillStyle = '#efefe8'; c.fillRect(x - W / n * 0.42, H * 0.05, W / n * 0.84, H * 0.9);
          c.fillStyle = '#999'; c.beginPath(); c.arc(x, H * 0.28, W / n * 0.25, 0, 7); c.fill();
          c.fillStyle = '#222'; c.font = `bold ${H * 0.16}px sans-serif`; c.textAlign = 'center';
          c.fillText(String(i + 1), x, H * 0.62);
          c.font = `${H * 0.12}px sans-serif`; c.fillText(t, x, H * 0.85);
        });
      });
      for (let i = 0; i < n; i++) this.tp('TB_' + (i + 1), g, (n * w + 0.006) * ((i + 0.5) / n - 0.5), 0.066 * (0.5 - 0.28), 0.0255);
      this.label(this.scene, 'TB1（制御信号）', 0.07, 0.012, 0.13, 1.017, Z0 + 0.046, { bg: '#ece8dc' });
    }
    // ---------- 接地 ----------
    {
      const g = this.onPlate('pe', 0.14, 0.022, 0.02, 0.22, 0.5, '#c98b4a');
      this.label(g, '⏚ PE', 0.03, 0.014, -0.05, 0, 0.0105, { bg: '#c98b4a' });
      this.tp('PE', g, 0.02, 0, 0.012);
      for (let i = 0; i < 4; i++) this.cyl(0.003, 0.4, '#2f8a3c', 0.17 + i * 0.03, 0.31, Z0 + 0.015);
    }
    // 電源引込みケーブル
    for (let i = 0; i < 3; i++) this.cyl(0.006, 0.18, '#222', -0.32 + i * 0.03, 1.72, Z0 + 0.04);
  }

  buildField() {
    const S = this.scene;
    const MX = (x) => 1.1 + x * 1.2;
    this.MX = MX;
    // テーブル
    this.box(1.5, 0.04, 0.9, '#7d8790', 1.7, 0.76, 0);
    for (const [x, z] of [[1.0, -0.4], [2.4, -0.4], [1.0, 0.4], [2.4, 0.4]]) this.box(0.05, 0.74, 0.05, '#5c656e', x, 0.37, z);
    // コンベア
    const cg = new THREE.Group(); S.add(cg); cg.userData = { comp: 'conv' }; this.pickables.push(cg);
    this.box(1.24, 0.06, 0.02, '#9aa3ab', 1.7, 0.86, 0.13, cg);
    this.box(1.24, 0.06, 0.02, '#9aa3ab', 1.7, 0.86, -0.13, cg);
    for (const x of [1.15, 2.25]) this.box(0.04, 0.08, 0.3, '#6b747c', x, 0.82, 0, cg);
    const bc = document.createElement('canvas'); bc.width = 256; bc.height = 64;
    const bctx = bc.getContext('2d'); bctx.fillStyle = '#2f3338'; bctx.fillRect(0, 0, 256, 64);
    bctx.fillStyle = '#3f454c'; for (let i = 0; i < 256; i += 32) bctx.fillRect(i, 0, 10, 64);
    this.beltTex = new THREE.CanvasTexture(bc); this.beltTex.wrapS = THREE.RepeatWrapping; this.beltTex.repeat.set(8, 1); this.beltTex.colorSpace = THREE.SRGBColorSpace;
    const belt = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.24), new THREE.MeshStandardMaterial({ map: this.beltTex, roughness: 0.9 }));
    belt.rotation.x = -Math.PI / 2; belt.position.set(1.7, 0.885, 0); cg.add(belt);
    this.rollers = [this.cyl(0.03, 0.24, '#8a939c', 1.1, 0.86, 0, cg, 'z'), this.cyl(0.03, 0.24, '#8a939c', 2.3, 0.86, 0, cg, 'z')];
    // モータ
    { const g = new THREE.Group(); S.add(g); g.userData = { comp: 'motor' }; this.pickables.push(g);
      this.cyl(0.055, 0.16, '#2f6db3', 1.1, 0.86, -0.26, g, 'z');
      this.box(0.1, 0.1, 0.08, '#2a5a94', 1.1, 0.86, -0.16, g);
      this.motorFan = this.cyl(0.04, 0.01, '#ddd', 1.1, 0.86, -0.345, g, 'z');
      this.label(g, 'M1', 0.05, 0.025, 1.1, 0.92, -0.26, { bg: '#2f6db3', color: '#fff' }).rotation.y = -Math.PI / 2; }
    // シュート
    { const px = MX(GEOM.pusherX);
      const ch = this.box(0.16, 0.01, 0.32, '#c9b77c', px, 0.84, -0.33); ch.rotation.x = -0.25;
      this.box(0.01, 0.06, 0.32, '#b8a66a', px - 0.08, 0.86, -0.33); this.box(0.01, 0.06, 0.32, '#b8a66a', px + 0.08, 0.86, -0.33);
      this.box(0.2, 0.08, 0.15, '#3a6f3f', px, 0.82, -0.56);
      this.label(S, '良品箱', 0.1, 0.03, px, 0.83, -0.484, { bg: '#3a6f3f', color: '#fff' }); }
    // 流出箱
    this.box(0.12, 0.08, 0.3, '#8b3a3a', 2.4, 0.82, 0);
    // 光電センサ
    const sensor = (id, x, getPow, getDet) => {
      const g = new THREE.Group(); S.add(g); g.userData = { comp: id }; this.pickables.push(g);
      const X = MX(x);
      this.box(0.025, 0.1, 0.02, '#333', X, 0.93, -0.15, g);
      this.box(0.025, 0.1, 0.02, '#333', X, 0.93, 0.15, g);
      this.box(0.03, 0.035, 0.03, '#f1c232', X, 0.995, -0.15, g);
      this.box(0.03, 0.035, 0.03, '#f1c232', X, 0.995, 0.15, g);
      const pw = this.box(0.008, 0.006, 0.008, '#222', X - 0.007, 1.015, 0.15, g, { emissive: '#000' });
      const dt = this.box(0.008, 0.006, 0.008, '#222', X + 0.007, 1.015, 0.15, g, { emissive: '#000' });
      pw.material = pw.material.clone(); dt.material = dt.material.clone();
      const beam = this.cyl(0.002, 0.28, '#ff2020', X, 0.94, 0, g, 'z', { emissive: '#ff2020', transparent: true, opacity: 0.5 });
      beam.material = beam.material.clone();
      this.sensorParts = this.sensorParts || [];
      this.sensorParts.push({ pw, dt, beam, getPow, getDet });
      this.label(g, id.toUpperCase(), 0.04, 0.015, X, 1.04, 0.15, { bg: '#fff' });
    };
    sensor('ph1', GEOM.ph1X, () => this.hw.state && this.hw.state.sensorLed.ph1, () => this.hw.state && this.hw.state.sensorLed.ph1Det);
    sensor('ph2', GEOM.ph2X, () => this.hw.state && this.hw.state.sensorLed.ph2, () => this.hw.state && this.hw.state.sensorLed.ph2Det);
    // シリンダ
    { const px = MX(GEOM.pusherX);
      const g = new THREE.Group(); S.add(g); g.userData = { comp: 'cyl' }; this.pickables.push(g);
      this.cyl(0.025, 0.2, '#c0c7ce', px, 0.92, 0.3, g, 'z', { metalness: 0.5, roughness: 0.3 });
      this.box(0.06, 0.06, 0.02, '#8a939c', px, 0.92, 0.2, g);
      this.box(0.06, 0.06, 0.02, '#8a939c', px, 0.92, 0.4, g);
      this.rod = this.cyl(0.008, 1, '#e8ecef', px, 0.92, 0.1, g, 'z', { metalness: 0.7, roughness: 0.2 });
      this.pusher = this.box(0.12, 0.06, 0.012, '#555', px, 0.915, 0.13, g);
      const sw = (z) => { const b = this.box(0.012, 0.012, 0.03, '#222', px + 0.028, 0.935, z, g); const l = this.box(0.006, 0.006, 0.006, '#300', px + 0.028, 0.944, z - 0.012, g, { emissive: '#000' }); l.material = l.material.clone(); return [b, l]; };
      this.sw1 = sw(0.22);
      this.sw2 = sw(0.38);
      this.label(g, 'SW1', 0.025, 0.01, px + 0.045, 0.95, 0.22, { bg: '#fff' }).rotation.y = Math.PI / 2;
      this.label(g, 'SW2', 0.025, 0.01, px + 0.045, 0.95, 0.38, { bg: '#fff' }).rotation.y = Math.PI / 2;
      // 電磁弁
      const v = new THREE.Group(); S.add(v); v.userData = { comp: 'sol' }; this.pickables.push(v);
      this.box(0.08, 0.04, 0.035, '#3d6fb6', px + 0.2, 0.8, 0.33, v);
      this.box(0.025, 0.035, 0.03, '#222', px + 0.25, 0.81, 0.33, v);
      this.solLed = this.box(0.008, 0.008, 0.004, '#300', px + 0.25, 0.81, 0.347, v, { emissive: '#000' }); this.solLed.material = this.solLed.material.clone();
      this.label(v, 'SOL1', 0.04, 0.012, px + 0.19, 0.8, 0.3485, { bg: '#3d6fb6', color: '#fff' });
      // エア配管
      const tube = (pts, col) => { const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))); const m = new THREE.Mesh(new THREE.TubeGeometry(c, 30, 0.004, 6), this.mat(col)); S.add(m); };
      tube([[px + 0.18, 0.82, 0.31], [px + 0.1, 0.9, 0.25], [px, 0.95, 0.22]], '#1e88e5');
      tube([[px + 0.21, 0.82, 0.31], [px + 0.12, 0.93, 0.38], [px, 0.95, 0.39]], '#e53935');
      tube([[px + 0.2, 0.79, 0.35], [1.6, 0.8, 0.4], [1.35, 0.85, 0.36]], '#1e88e5');
    }
    // FRL
    { const g = new THREE.Group(); S.add(g); g.userData = { comp: 'frl' }; this.pickables.push(g);
      this.box(0.05, 0.05, 0.05, '#555', 1.3, 0.93, 0.36, g);
      this.cyl(0.02, 0.07, '#cfd8dc', 1.3, 0.87, 0.36, g, 'y', { transparent: true, opacity: 0.7 });
      this.box(0.05, 0.05, 0.05, '#555', 1.36, 0.93, 0.36, g);
      this.cyl(0.018, 0.04, '#333', 1.36, 0.975, 0.36, g);
      this.face(g, 0.045, 0.045, 1.33, 1.0, 0.39, (c, W, H) => {
        c.fillStyle = '#fff'; c.beginPath(); c.arc(W / 2, H / 2, W * 0.48, 0, 7); c.fill();
        c.strokeStyle = '#333'; c.lineWidth = W * 0.03; c.stroke();
        c.fillStyle = '#333'; c.font = `bold ${W * 0.12}px sans-serif`; c.textAlign = 'center'; c.fillText('MPa', W / 2, H * 0.78);
        for (let i = 0; i <= 10; i++) { const a = Math.PI * 0.75 + i * Math.PI * 1.5 / 10; c.beginPath(); c.moveTo(W / 2 + Math.cos(a) * W * 0.4, H / 2 + Math.sin(a) * H * 0.4); c.lineTo(W / 2 + Math.cos(a) * W * 0.46, H / 2 + Math.sin(a) * H * 0.46); c.stroke(); }
        c.font = `${W * 0.1}px sans-serif`; c.fillText('0', W * 0.25, H * 0.8); c.fillText('0.5', W / 2, H * 0.2); c.fillText('1.0', W * 0.76, H * 0.8);
        const p = this.hw.state ? this.hw.state.air : 0.5;
        const a = Math.PI * 0.75 + (p / 1.0) * Math.PI * 1.5;
        c.strokeStyle = '#d00'; c.lineWidth = W * 0.04; c.beginPath(); c.moveTo(W / 2, H / 2); c.lineTo(W / 2 + Math.cos(a) * W * 0.38, H / 2 + Math.sin(a) * H * 0.38); c.stroke();
      }, () => 'g' + (this.hw.state ? this.hw.state.air : ''));
      this.cyl(0.01, 0.06, '#888', 1.23, 0.93, 0.36, g, 'x');
      this.valveLever = this.box(0.05, 0.008, 0.012, '#f57c00', 1.22, 0.95, 0.36, g);
      this.label(g, 'FRL', 0.03, 0.012, 1.33, 0.885, 0.39, { bg: '#fff' });
    }
    // ポンプ
    { const g = new THREE.Group(); S.add(g); g.userData = { comp: 'pump' }; this.pickables.push(g);
      this.box(0.3, 0.04, 0.2, '#555', 2.65, 0.02, 0.5, g);
      this.pumpMotor = this.cyl(0.07, 0.2, '#2f6db3', 2.6, 0.12, 0.5, g, 'x'); this.pumpMotor.material = this.pumpMotor.material.clone();
      this.cyl(0.06, 0.08, '#8a939c', 2.75, 0.12, 0.5, g, 'x');
      this.label(g, 'P1 ポンプ', 0.08, 0.025, 2.6, 0.2, 0.572, { bg: '#fff' });
    }
  }

  buildOpBox() {
    const S = this.scene;
    const g = new THREE.Group(); S.add(g); g.userData = { comp: 'opbox' }; this.pickables.push(g);
    this.box(0.04, 1.0, 0.04, '#5c656e', 0.72, 0.5, 0.35, g);
    this.box(0.16, 0.3, 0.09, '#d6d8d2', 0.72, 1.15, 0.35, g);
    const z = 0.35 + 0.046;
    this.face(g, 0.155, 0.295, 0.72, 1.15, z, (c, W, H) => {
      c.fillStyle = '#d6d8d2'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#222'; c.font = `bold ${W * 0.07}px sans-serif`; c.textAlign = 'center';
      const t = [['運転', 0.3, 0.42], ['停止', 0.7, 0.42], ['ﾘｾｯﾄ', 0.3, 0.68], ['自動/手動', 0.7, 0.68], ['運転', 0.3, 0.13], ['異常', 0.7, 0.13], ['非常停止', 0.5, 0.97]];
      t.forEach(([s, x, y]) => c.fillText(s, W * x, H * y));
    });
    const btn = (x, y, col) => this.cyl(0.016, 0.02, col, x, y, z + 0.01, g, 'z');
    btn(0.72 - 0.035, 1.15 + 0.025, '#2e9e44');
    btn(0.72 + 0.035, 1.15 + 0.025, '#d32f2f');
    btn(0.72 - 0.035, 1.15 - 0.05, '#1e63c6');
    this.box(0.03, 0.012, 0.02, '#222', 0.72 + 0.035, 1.15 - 0.05, z + 0.01, g);
    this.cyl(0.026, 0.025, '#d50000', 0.72, 1.15 - 0.11, z + 0.015, g, 'z');
    this.cyl(0.03, 0.006, '#ffd600', 0.72, 1.15 - 0.11, z + 0.002, g, 'z');
    this.lampRun = this.cyl(0.014, 0.015, '#1b5e20', 0.72 - 0.035, 1.15 + 0.1, z + 0.008, g, 'z', { emissive: '#000' }); this.lampRun.material = this.lampRun.material.clone();
    this.lampAlarm = this.cyl(0.014, 0.015, '#7f0000', 0.72 + 0.035, 1.15 + 0.1, z + 0.008, g, 'z', { emissive: '#000' }); this.lampAlarm.material = this.lampAlarm.material.clone();
  }

  buildCables() {
    const S = this.scene;
    const tube = (pts, r, col) => { const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))); const m = new THREE.Mesh(new THREE.TubeGeometry(c, 40, r, 8), this.mat(col)); S.add(m); };
    tube([[0.2, 0.3, 0.05], [0.3, 0.02, 0.15], [0.9, 0.02, 0.2], [1.0, 0.3, 0.2], [1.05, 0.78, 0.2]], 0.012, '#555');
    tube([[0.15, 0.3, 0.0], [0.4, 0.03, 0.25], [0.72, 0.03, 0.35], [0.72, 0.4, 0.38]], 0.01, '#666');
    tube([[0.25, 0.3, -0.05], [0.6, 0.02, 0.6], [2.3, 0.02, 0.6], [2.5, 0.1, 0.5]], 0.012, '#555');
  }

  // ===================== 更新 =====================
  update() {
    const hw = this.hw, s = hw.state, m = hw.m;
    if (!s) return;
    for (const f of this.faces) {
      const k = f.key();
      if (k !== f.last) {
        f.last = k;
        const ctx = f.canvas.getContext('2d');
        ctx.clearRect(0, 0, f.w, f.h);
        f.draw(ctx, f.w, f.h);
        f.tex.needsUpdate = true;
      }
    }
    // ベルト・ローラー
    this.beltTex.offset.x = -m.belt * 8;
    if (m.convRunning) { this.rollers.forEach((r) => { r.rotation.y += 0.15; }); this.motorFan.rotation.y += 0.6; }
    // ワーク
    const seen = new Set();
    for (const w of m.works) {
      seen.add(w.id);
      let mesh = this.workMeshes.get(w.id);
      if (!mesh) { mesh = this.box(0.084, 0.084, 0.084, '#e8a33c', 0, 0, 0); this.workMeshes.set(w.id, mesh); }
      let y = 0.885 + 0.042, z = Math.min(0, 0.088 - (w.y / 0.75) * 0.6);
      let x = this.MX(Math.min(w.x, 1.02));
      if (w.state === 'ok' || w.y > 0.5) { y -= Math.max(0, (w.y - 0.5)) * 0.25; }
      if (w.state === 'fall') { x = this.MX(1.02) + 0.06; y = 0.86 - (0.6 - w.t) * 0.2; }
      mesh.position.set(x, y, z);
    }
    for (const [id, mesh] of this.workMeshes) if (!seen.has(id)) { this.scene.remove(mesh); this.workMeshes.delete(id); }
    // シリンダ
    const zp = 0.13 - m.cyl * 0.6;
    this.pusher.position.z = zp;
    const rodLen = 0.2 - zp + 0.006;
    this.rod.scale.y = rodLen; this.rod.position.z = zp + rodLen / 2;
    const em = (mesh, on, col) => { mesh.material.emissive.set(on ? col : '#000000'); mesh.material.emissiveIntensity = on ? 2 : 0; };
    em(this.sw1[1], s.sensorLed.sw4, '#ff2020');
    em(this.sw2[1], s.sensorLed.sw5, '#ff2020');
    this.sw2[0].position.x = this.MX(GEOM.pusherX) + 0.028; this.sw2[0].position.z = hw.faults.sw5Shift && hw.m.pushedOnce ? 0.33 : 0.38;
    this.sw2[1].position.z = this.sw2[0].position.z - 0.012;
    em(this.solLed, s.sol, '#ff3b30');
    for (const p of this.sensorParts) {
      em(p.pw, p.getPow(), '#25d025'); em(p.dt, p.getDet(), '#ff9800');
      p.beam.visible = !!p.getPow();
    }
    em(this.lampRun, s.lampRun, '#38ff4a');
    em(this.lampAlarm, s.lampAlarm, '#ff2a2a');
    em(this.pumpMotor, false, '#000');
    if (s.mc) this.pumpMotor.rotation.x += 0.4;
    this.valveLever.rotation.y = hw.valveOpen ? 0 : Math.PI / 2;
    // テストポイントの強調
    for (const t of this.tps) {
      t.visible = this.testerMode;
      const sel = this.cb.probeState ? this.cb.probeState(t.userData.tp) : null;
      const hov = this.hoverTp === t.userData.tp;
      t.material.emissive.set(sel === 'red' ? '#ff0000' : sel === 'black' ? '#3050ff' : hov ? '#ffcc00' : '#000000');
      t.scale.setScalar(sel ? 1.6 : hov ? 1.9 : 1);
    }
  }

  render() {
    if (this.tween) {
      const tw = this.tween; const k = Math.min(1, (performance.now() - tw.t0) / tw.ms); const e = k * (2 - k);
      this.camera.position.lerpVectors(tw.p0, tw.p1, e); this.controls.target.lerpVectors(tw.t0v, tw.t1, e);
      if (k >= 1) this.tween = null;
    }
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  setView(name, instant = false) {
    const V = {
      all: [[1.15, 1.75, 2.9], [1.1, 0.9, 0]],
      panel: [[0.02, 1.08, 1.75], [0, 1.04, -0.1]],
      plc: [[-0.2, 1.3, 0.48], [-0.2, 1.25, -0.1]],
      lower: [[-0.02, 1.0, 0.65], [0.0, 0.98, -0.1]],
      field: [[1.75, 1.55, 1.45], [1.75, 0.85, 0]],
    }[name];
    if (!V) return;
    const p1 = new THREE.Vector3(...V[0]), t1 = new THREE.Vector3(...V[1]);
    if (instant) { this.camera.position.copy(p1); this.controls.target.copy(t1); this.controls.update(); return; }
    this.tween = { p0: this.camera.position.clone(), p1, t0v: this.controls.target.clone(), t1, t0: performance.now(), ms: 700 };
  }

  focusComp(id) {
    const g = this.pickables.find((p) => p.userData.comp === id);
    if (!g) return;
    const b = new THREE.Box3().setFromObject(g);
    const c = b.getCenter(new THREE.Vector3());
    const size = b.getSize(new THREE.Vector3()).length();
    const dist = Math.max(0.25, size * 2.2);
    const p1 = c.clone().add(new THREE.Vector3(0.05, 0.04, dist));
    this.tween = { p0: this.camera.position.clone(), p1, t0v: this.controls.target.clone(), t1: c, t0: performance.now(), ms: 700 };
  }

  highlight(id) {
    if (this.helper) { this.scene.remove(this.helper); this.helper = null; }
    const g = this.pickables.find((p) => p.userData.comp === id);
    if (!g) return;
    this.helper = new THREE.BoxHelper(g, '#ffcc00');
    this.scene.add(this.helper);
  }

  intersect(e, list) {
    const r = this.renderer.domElement.getBoundingClientRect();
    this.mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    this.ray.setFromCamera(this.mouse, this.camera);
    return this.ray.intersectObjects(list, true);
  }

  // 画面上でマウスに一番近い端子を探す（小さな端子でも当てやすいように、半径 px 以内に吸い付ける）
  nearestTP(e, px = 22) {
    const r = this.renderer.domElement.getBoundingClientRect();
    const mx = e.clientX - r.left, my = e.clientY - r.top;
    const v = new THREE.Vector3();
    let best = null, bd = px;
    for (const t of this.tps) {
      if (!t.visible) continue;
      t.getWorldPosition(v);
      v.project(this.camera);
      if (v.z > 1) continue;
      const sx = (v.x + 1) / 2 * r.width, sy = (1 - v.y) / 2 * r.height;
      const d = Math.hypot(sx - mx, sy - my);
      if (d < bd) { bd = d; best = t.userData.tp; }
    }
    return best;
  }

  pick(e) {
    if (this.testerMode) {
      const id = this.nearestTP(e);
      if (id) { this.cb.onTestPoint && this.cb.onTestPoint(id, e.button === 2 ? 'black' : 'red'); return; }
      if (e.button === 2) return;
    }
    const hits = this.intersect(e, this.pickables);
    for (const h of hits) {
      let o = h.object;
      while (o && !(o.userData && o.userData.comp)) o = o.parent;
      if (o) { this.highlight(o.userData.comp); this.cb.onPick && this.cb.onPick(o.userData.comp); return; }
    }
  }

  hover(e) {
    if (!this.testerMode) { this.tip.classList.add('hidden'); return; }
    const id = this.nearestTP(e);
    this.hoverTp = id;
    if (id) {
      const r = this.container.getBoundingClientRect();
      this.tip.innerHTML = `<b>${TP[id]?.label || id}</b><br><span style="color:#ff8a80">左クリック＝赤</span>　<span style="color:#9fb4ff">右クリック＝黒</span>`;
      this.tip.style.left = (e.clientX - r.left + 12) + 'px'; this.tip.style.top = (e.clientY - r.top + 12) + 'px';
      this.tip.classList.remove('hidden');
      this.renderer.domElement.style.cursor = 'crosshair';
    } else { this.tip.classList.add('hidden'); this.renderer.domElement.style.cursor = ''; }
  }
}
