// 第1章：制御盤と模擬装置の3D表示（Three.js）
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GEOM } from '../sim/machine.js';
import { TP } from './hw.js';
import { nodeKey, descOf } from './drawings.js';
import { store } from '../ui.js';

const PXM = 6500; // テクスチャ解像度（px/m）
const Z0 = -0.14; // 取付板の前面

// 盤内の線色（IEC 60204-1 / JIS B 9960-1 の色分け例：黒=動力、赤=AC制御、青=DC制御、緑=接地）
const WIRE_COL = { power: '#1b1b1d', ac: '#c62828', dc: '#2457c5', pe: '#2f8a3c' };
const wireKind = (n) => (/^([RST][01]|I[RST]|[UVW]2?)$/.test(n) ? 'power' : /^(L11|L21|THR9|MCA)/.test(n) ? 'ac' : n === 'PE' ? 'pe' : 'dc');

export class Panel3D {
  constructor(container, hw, cb = {}) {
    this.hw = hw; this.cb = cb;
    this.container = container;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#d9e1e8');
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    const pm = new THREE.PMREMGenerator(this.renderer);
    this.envRT = pm.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.42;
    pm.dispose();
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.02, 50);
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.12;
    this.controls.minDistance = 0.15; this.controls.maxDistance = 6;
    this.controls.maxPolarAngle = Math.PI * 0.52;
    this.pickables = []; this.faces = []; this.tps = []; this.mats = {};
    this.testerMode = false;
    this.workMeshes = new Map();
    this.wires = []; this.frame = 0;

    this.scene.add(new THREE.HemisphereLight('#ffffff', '#8d9399', 0.42));
    const dir = new THREE.DirectionalLight('#fff6e8', 1.35);
    dir.position.set(2.2, 3.6, 3.4);
    dir.target.position.set(1.1, 0.8, 0);
    dir.castShadow = true;
    dir.shadow.mapSize.set(2048, 2048);
    Object.assign(dir.shadow.camera, { left: -2.6, right: 2.6, top: 1.9, bottom: -1.9, near: 0.5, far: 9 });
    dir.shadow.bias = -0.0006; dir.shadow.normalBias = 0.004; dir.shadow.radius = 3;
    this.scene.add(dir, dir.target);
    const fill = new THREE.DirectionalLight('#e6f0ff', 0.32);
    fill.position.set(-2, 1.5, 2.5);
    this.scene.add(fill);

    this.build();
    this.setQuality(store.get('ch1.lite', false));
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
    this.envRT.dispose();
    this.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) { o.material.map?.dispose(); o.material.dispose(); } });
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }

  // 軽量表示：影をやめて解像度を下げる（内蔵GPUのPC向け）
  setQuality(lite) {
    this.lite = !!lite;
    store.set('ch1.lite', this.lite);
    this.renderer.setPixelRatio(this.lite ? 1 : Math.min(2, window.devicePixelRatio || 1));
    this.renderer.shadowMap.enabled = !this.lite;
    this.scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; });
    this.resize();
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
    const mn = Math.min(w, h, d);
    const geo = mn >= 0.01 ? new RoundedBoxGeometry(w, h, d, 2, Math.min(0.0045, mn * 0.12)) : new THREE.BoxGeometry(w, h, d);
    const m = new THREE.Mesh(geo, this.mat(color, o));
    m.position.set(x, y, z);
    m.castShadow = !(o && o.transparent); m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  cyl(r, len, color, x, y, z, parent = this.scene, axis = 'y', o) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 32), this.mat(color, o));
    m.position.set(x, y, z);
    m.castShadow = !(o && o.transparent); m.receiveShadow = true;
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
    tex.anisotropy = 8;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.62, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.06 }));
    m.receiveShadow = true;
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
    // 床（塗り床＋安全通路のライン）と壁
    const fc = document.createElement('canvas'); fc.width = fc.height = 512;
    const f = fc.getContext('2d'); f.fillStyle = '#b9c2c0'; f.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 5200; i++) { f.fillStyle = `rgba(${Math.random() > 0.5 ? '255,255,255' : '70,85,85'},${Math.random() * 0.07})`; f.fillRect(Math.random() * 512, Math.random() * 512, 2, 2); }
    const ft = new THREE.CanvasTexture(fc); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(6, 6); ft.colorSpace = THREE.SRGBColorSpace;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.MeshStandardMaterial({ map: ft, roughness: 0.42, metalness: 0.02 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
    for (const [w, d, x, z] of [[7, 0.07, 1.1, 1.35], [0.07, 2.5, -1.6, 0.1]]) {
      const l = new THREE.Mesh(new THREE.PlaneGeometry(w, d), this.mat('#e6b800', { roughness: 0.6 }));
      l.rotation.x = -Math.PI / 2; l.position.set(x, 0.002, z); l.receiveShadow = true; S.add(l);
    }
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 5), this.mat('#e9edf0', { roughness: 0.95 }));
    wall.position.set(0, 2.5, -1.15); wall.receiveShadow = true; S.add(wall);
    const dado = new THREE.Mesh(new THREE.PlaneGeometry(14, 1), this.mat('#9fb4bd', { roughness: 0.9 }));
    dado.position.set(0, 0.5, -1.145); dado.receiveShadow = true; S.add(dado);

    this.buildCabinet();
    this.buildPanelParts();
    this.buildField();
    this.buildOpBox();
    this.buildCables();
    this.buildWires();
  }

  buildCabinet() {
    const C = '#dcddd6';
    const g = new THREE.Group(); this.scene.add(g);
    this.box(0.92, 0.3, 0.38, '#5d6166', 0, 0.15, 0, g);            // チャンネルベース
    this.box(0.92, 1.45, 0.02, C, 0, 1.025, -0.17, g);               // 背面
    this.box(0.02, 1.45, 0.36, C, -0.45, 1.025, 0, g);               // 左側
    this.box(0.02, 1.45, 0.36, C, 0.45, 1.025, 0, g);                // 右側
    this.box(0.92, 0.02, 0.36, C, 0, 1.75, 0, g);                    // 天板
    this.box(0.92, 0.02, 0.36, C, 0, 0.3, 0, g);                     // 底板
    this.box(0.84, 1.36, 0.012, '#efe3c2', 0, 1.03, Z0 - 0.006, g);   // 取付板
    // 扉（左ヒンジで開いている）
    const pivot = new THREE.Group(); pivot.position.set(-0.46, 1.025, 0.18); pivot.rotation.y = -1.95; this.scene.add(pivot);
    this.box(0.92, 1.45, 0.025, C, 0.46, 0, 0, pivot);
    this.box(0.25, 0.32, 0.03, '#b9a77a', 0.46, 0.2, -0.025, pivot);   // 図面ポケット
    this.label(pivot, '図面', 0.1, 0.04, 0.46, 0.25, -0.041, { bg: '#b9a77a' }).rotation.y = Math.PI;
    this.box(0.03, 0.12, 0.03, '#333', 0.86, 0, 0.025, pivot);        // ハンドル
    // 銘板
    this.label(this.scene, '制御盤  CP-01（トレーニング用）', 0.4, 0.035, 0, 1.79, 0.172, { bg: '#f4f4f0' });
    // ダクト
    const duct = (w, h, x, y) => { 
      const m = this.onPlate('duct', w, h, 0.07, x, y, '#b4bac0');
      // 側面のスリット（配線の出し入れ口）
      const hz = w > h, L = hz ? w : h, n = Math.floor(L / 0.0125);
      const slots = new THREE.InstancedMesh(new THREE.BoxGeometry(hz ? 0.005 : h > w ? w + 0.0012 : 0, hz ? h + 0.0012 : 0.005, 0.05), this.mat('#4b5157', { roughness: 0.9 }), n);
      const M = new THREE.Matrix4();
      for (let i = 0; i < n; i++) { const p = -L / 2 + (i + 0.5) * L / n; M.makeTranslation(hz ? p : 0, hz ? 0 : p, -0.006); slots.setMatrixAt(i, M); }
      m.add(slots);
      this.box(hz ? w : w + 0.003, hz ? h + 0.003 : h, 0.008, '#c3c8cd', 0, 0, 0.0345, m);   // ふた
      return m;
    };
    duct(0.8, 0.055, 0, 1.445);
    duct(0.8, 0.055, 0, 1.155);
    duct(0.8, 0.055, 0, 0.78);
    duct(0.05, 0.6, -0.39, 0.6 + 0.48);
    duct(0.05, 0.6, 0.39, 0.6 + 0.48);
    // DINレール
    const rail = (x0, x1, y) => {
      const o = { metalness: 0.85, roughness: 0.35 };
      this.box(x1 - x0, 0.035, 0.002, '#c9ced3', (x0 + x1) / 2, y, Z0 + 0.0015, this.scene, o);
      for (const s of [-1, 1]) this.box(x1 - x0, 0.005, 0.006, '#d8dce0', (x0 + x1) / 2, y + s * 0.015, Z0 + 0.004, this.scene, o);
    };
    rail(-0.35, 0.35, 1.565); rail(-0.15, 0.34, 1.29); rail(-0.05, 0.34, 0.97);
    // 盤内灯
    this.box(0.5, 0.018, 0.03, '#ffffff', 0, 1.728, 0.1, this.scene, { emissive: '#ffffff', emissiveIntensity: 1.4 });
    const pl = new THREE.PointLight('#fff8ea', 0.28, 1.8, 1.6); pl.position.set(0, 1.66, 0.22); this.scene.add(pl);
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
    { const g = cp('cp1', -0.19, 0.036, 2, 'CP1', () => hw.cp1); this.tp('CP1_P1', g, -0.009, 0.052, 0.04); this.tp('CP1_P2', g, 0.009, 0.052, 0.04); this.tp('CP1_1', g, -0.009, -0.052, 0.04); this.tp('CP1_2', g, 0.009, -0.052, 0.04); }
    { const g = cp('cp2', -0.152, 0.02, 1, 'CP2', () => hw.cp2); this.tp('CP2_1', g, 0, 0.052, 0.04); this.tp('CP2_2', g, 0, -0.052, 0.04); }
    { const g = cp('cp3', -0.1, 0.054, 3, 'CP3', () => hw.cp3); ['R1', 'S1', 'T1'].forEach((p, i) => this.tp('CP3_' + p, g, -0.018 + i * 0.018, 0.052, 0.04)); ['R', 'S', 'T'].forEach((p, i) => this.tp('CP3_' + p, g, -0.018 + i * 0.018, -0.052, 0.04)); }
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
      this.box(0.25, 0.125, 0.012, '#565c63', -0.255, 1.29, Z0 + 0.006);
      for (const sx of [-0.375, -0.137]) for (const sy of [1.24, 1.34]) this.cyl(0.003, 0.004, '#c9ced3', sx, sy, Z0 + 0.013, this.scene, 'z', { metalness: 0.8, roughness: 0.3 });
      const unit = (id, x, w, draw, key) => {
        const g = this.onPlate(id, w, 0.11, 0.095, x, 1.29, '#3f4247');
        this.face(g, w * 0.96, 0.106, 0, 0, 0.0478, draw, key);
        return g;
      };
      // 共通の外観：上部=表示部（濃色）、下部=扉・端子台
      const body = (c, W, H, name, model) => {
        const g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#454a52'); g.addColorStop(0.5, '#535963'); g.addColorStop(1, '#40454c');
        c.fillStyle = g; c.fillRect(0, 0, W, H);
        c.fillStyle = '#2b2f35'; c.fillRect(0, 0, W, H * 0.09);
        c.fillStyle = '#fff'; c.font = `bold ${H * 0.05}px sans-serif`; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillText(name, W * 0.08, H * 0.065);
        if (model) { c.fillStyle = '#aeb6c0'; c.font = `${H * 0.032}px sans-serif`; c.textAlign = 'right'; c.fillText(model, W * 0.94, H * 0.062); }
        c.strokeStyle = '#2b2f35'; c.lineWidth = W * 0.02; c.strokeRect(0, 0, W, H);
      };
      const lamp = (c, x, y, w, h, on, col) => {
        c.save(); if (on) { c.shadowColor = col; c.shadowBlur = h * 1.6; } c.fillStyle = on ? col : '#1d2024'; c.fillRect(x, y, w, h); c.restore();
      };
      const screw = (c, x, y, r) => {
        const g = c.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, '#fff'); g.addColorStop(1, '#8d959d');
        c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.strokeStyle = '#555c63'; c.lineWidth = r * 0.22;
        c.beginPath(); c.moveTo(x - r * 0.6, y); c.lineTo(x + r * 0.6, y); c.moveTo(x, y - r * 0.6); c.lineTo(x, y + r * 0.6); c.stroke();
      };
      const gp = unit('plcpsu', -0.352, 0.046, (c, W, H) => {
        body(c, W, H, 'POWER');
        lamp(c, W * 0.1, H * 0.13, W * 0.2, H * 0.025, hw.state ? hw.state.plcPower : true, '#4cff6a');
        c.fillStyle = '#dfe4ea'; c.font = `${H * 0.036}px sans-serif`; c.textAlign = 'left'; c.fillText('POWER', W * 0.38, H * 0.156);
        for (let i = 0; i < 7; i++) { c.fillStyle = '#33383e'; c.fillRect(W * 0.12, H * (0.24 + i * 0.03), W * 0.76, H * 0.014); }
        c.fillStyle = '#dfe4ea'; c.textAlign = 'center'; c.fillText('AC100-240V', W / 2, H * 0.52);
        c.fillStyle = '#23262b'; c.fillRect(W * 0.1, H * 0.56, W * 0.8, H * 0.4);
        ['L', 'N', '⏚', 'LG'].forEach((t, i) => { const y = H * (0.61 + i * 0.095); screw(c, W * 0.66, y, H * 0.026); c.fillStyle = '#eee'; c.font = `bold ${H * 0.038}px sans-serif`; c.fillText(t, W * 0.3, y + H * 0.014); });
      }, () => 'p' + (hw.state && hw.state.plcPower));
      unit('cpu', -0.302, 0.05, (c, W, H) => {
        const s = hw.state || {};
        body(c, W, H, 'CPU');
        const led = (y, on, col, t) => { lamp(c, W * 0.1, H * y, W * 0.16, H * 0.022, on, col); c.fillStyle = '#dfe4ea'; c.font = `${H * 0.036}px sans-serif`; c.textAlign = 'left'; c.fillText(t, W * 0.32, H * (y + 0.024)); };
        led(0.115, s.plcPower, '#4cff6a', 'MODE');
        led(0.16, s.plcRun, '#4cff6a', 'RUN');
        led(0.205, false, '#ff4a3d', 'ERR.');
        led(0.25, false, '#ff4a3d', 'BAT.');
        c.fillStyle = '#1b1d21'; c.fillRect(W * 0.1, H * 0.32, W * 0.36, H * 0.13);
        const run = hw.plcSwitch === 'RUN';
        c.fillStyle = '#e8ebee'; c.fillRect(W * 0.14, H * (run ? 0.33 : 0.39), W * 0.28, H * 0.05);
        c.font = `bold ${H * 0.034}px sans-serif`; c.fillStyle = run ? '#9dff9d' : '#dfe4ea'; c.fillText('RUN', W * 0.52, H * 0.37); c.fillStyle = run ? '#dfe4ea' : '#ffd27a'; c.fillText('STOP', W * 0.52, H * 0.435);
        c.fillStyle = '#383d44'; c.fillRect(W * 0.08, H * 0.5, W * 0.84, H * 0.46);
        c.fillStyle = '#0d0e10'; c.fillRect(W * 0.16, H * 0.55, W * 0.32, H * 0.05); c.strokeStyle = '#aab'; c.lineWidth = W * 0.012; c.strokeRect(W * 0.16, H * 0.55, W * 0.32, H * 0.05);
        c.fillStyle = '#0d0e10'; c.fillRect(W * 0.16, H * 0.67, W * 0.42, H * 0.12); c.strokeRect(W * 0.16, H * 0.67, W * 0.42, H * 0.12);
        lamp(c, W * 0.18, H * 0.68, W * 0.07, H * 0.016, s.plcPower, '#4cff6a');
        c.fillStyle = '#dfe4ea'; c.font = `${H * 0.034}px sans-serif`; c.fillText('USB', W * 0.56, H * 0.59); c.fillText('LAN', W * 0.64, H * 0.75);
        c.fillStyle = '#fff'; c.fillRect(W * 0.12, H * 0.85, W * 0.76, H * 0.07); c.fillStyle = '#222'; c.font = `${H * 0.034}px sans-serif`; c.fillText('192.168.3.39', W * 0.15, H * 0.9);
      }, () => 'c' + JSON.stringify([hw.state && hw.state.plcRun, hw.state && hw.state.plcPower, hw.plcSwitch]));
      const ioDraw = (title, names, get, model) => (c, W, H) => {
        body(c, W, H, title, model);
        for (let i = 0; i < 16; i++) {
          const x = W * (0.07 + (i % 8) * 0.111), y = H * (i < 8 ? 0.12 : 0.2), on = get(i);
          lamp(c, x, y, W * 0.085, H * 0.024, on, '#ff9a2e');
          c.fillStyle = on ? '#ffd9a8' : '#b9c0c8'; c.font = `${H * 0.03}px sans-serif`; c.textAlign = 'center'; c.fillText(i.toString(16).toUpperCase(), x + W * 0.042, y + H * 0.056);
        }
        // 端子台：左=名称、右=ねじ端子（テスターを当てる位置）
        c.fillStyle = '#23262b'; c.fillRect(W * 0.06, H * 0.405, W * 0.88, H * 0.565);
        names.forEach((n, i) => {
          const y = H * (0.445 + i * 0.058);
          c.fillStyle = '#eef1f4'; c.fillRect(W * 0.1, y - H * 0.022, W * 0.36, H * 0.044);
          c.fillStyle = '#16181b'; c.font = `bold ${H * 0.034}px sans-serif`; c.textAlign = 'center'; c.fillText(n, W * 0.28, y + H * 0.013);
          screw(c, W * 0.76, y, H * 0.022);
        });
      };
      const xin = ['X0', 'X1', 'X2', 'X3', 'X4', 'X5', 'X6', 'X7', 'X8', 'X9', 'XA'];
      const gi = unit('plcin', -0.25, 0.048, ioDraw('入力 X', ['COM', 'X0', 'X1', 'X2', 'X3', 'X4', 'X5', 'X6', 'X7'], (i) => hw.state && hw.state.X[xin[i]], 'DC24V'),
        () => 'i' + (hw.state ? xin.map((k) => hw.state.X[k] ? 1 : 0).join('') : ''));
      this.tp('PLC_L', gp, 0.0074, 0.053 - 0.106 * 0.61, 0.0505); this.tp('PLC_N', gp, 0.0074, 0.053 - 0.106 * 0.705, 0.0505);
      ['IN_COM', 'IN_X0', 'IN_X1', 'IN_X2', 'IN_X3', 'IN_X4', 'IN_X5', 'IN_X6', 'IN_X7'].forEach((id, i) => this.tp(id, gi, 0.012, 0.053 - 0.106 * (0.445 + i * 0.058), 0.0505));
      const yo = ['Y20', 'Y21', 'Y22', 'Y23', 'Y24', 'Y25'];
      const go = unit('plcout', -0.2, 0.048, ioDraw('出力 Y', ['COM', 'Y20', 'Y21', 'Y22', 'Y23', 'Y24', 'Y25'], (i) => hw.state && i < 6 && hw.state.Yint[yo[i]], 'RELAY'),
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
        c.fillStyle = '#333'; c.font = `${W * 0.1}px sans-serif`; c.fillText('A1', W * 0.12, H * 0.62); c.fillText('A2', W * 0.88, H * 0.62); c.fillText('1/L1  3/L2  5/L3', W / 2, H * 0.27);
      }, () => 'mc' + (hw.state && hw.state.mc));
      this.tp('MC_A1', g, -0.0195, 0.003, 0.045); this.tp('MC_A2', g, 0.0195, 0.003, 0.045);
      ['MC_L1', 'MC_L2', 'MC_L3'].forEach((id, i) => this.tp(id, g, -0.014 + i * 0.014, 0.032, 0.045));
      const t = this.onPlate('thr', 0.05, 0.056, 0.07, 0.02, 1.242, '#d9d9d4');
      this.face(t, 0.046, 0.052, 0, 0, 0.0355, (c, W, H) => {
        c.fillStyle = '#d9d9d4'; c.fillRect(0, 0, W, H);
        c.fillStyle = '#333'; c.font = `bold ${W * 0.13}px sans-serif`; c.textAlign = 'center'; c.fillText('THR', W * 0.25, H * 0.17);
        c.fillStyle = '#1d5fd1'; c.beginPath(); c.arc(W * 0.7, H * 0.2, W * 0.09, 0, 7); c.fill();
        c.fillStyle = '#333'; c.font = `${W * 0.09}px sans-serif`; c.fillText('RESET', W * 0.7, H * 0.38); c.fillText('95', W * 0.07, H * 0.68); c.fillText('96', W * 0.93, H * 0.68); c.fillText('2/T1  4/T2  6/T3', W / 2, H * 0.82);
        c.fillStyle = hw.thrTrip ? '#ff7a00' : '#777'; c.fillRect(W * 0.12, H * 0.24, W * 0.3, H * 0.14);
        c.fillStyle = '#333'; c.fillText(hw.thrTrip ? 'TRIP' : '', W * 0.27, H * 0.48);
      }, () => 'thr' + hw.thrTrip);
      this.tp('THR_95', t, -0.0205, -0.003, 0.036); this.tp('THR_96', t, 0.0205, -0.003, 0.036);
      ['THR_T1', 'THR_T2', 'THR_T3'].forEach((id, i) => this.tp(id, t, -0.013 + i * 0.013, -0.024, 0.036));
    }
    // ---------- TB2 ----------
    {
      const g = this.onPlate('tb2', 0.16, 0.05, 0.045, 0.23, 1.29, '#d8d8d0');
      this.face(g, 0.156, 0.046, 0, 0, 0.0231, (c, W, H) => {
        c.fillStyle = '#d8d8d0'; c.fillRect(0, 0, W, H);
        c.strokeStyle = '#888'; c.font = `bold ${H * 0.22}px sans-serif`; c.textAlign = 'center'; c.fillStyle = '#333';
        ['U1', 'V1', 'W1', 'U2', 'V2', 'W2'].forEach((t, i) => { const x = W * (i + 0.5) / 6; c.strokeRect(x - W / 13, H * 0.1, W / 6.5, H * 0.8); c.fillText(t, x, H * 0.36); c.fillStyle = '#999'; c.beginPath(); c.arc(x, H * 0.66, H * 0.14, 0, 7); c.fill(); c.fillStyle = '#333'; });
      });
      ['U1', 'V1', 'W1', 'U2', 'V2', 'W2'].forEach((n, i) => this.tp('TB2_' + n, g, 0.156 * ((i + 0.5) / 6 - 0.5), -0.0074, 0.0255));
      this.label(this.scene, 'TB2（動力）', 0.06, 0.012, 0.23, 1.327, Z0 + 0.046, { bg: '#fffdf4' });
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
        ['STF', 'SD', 'A', 'C'].forEach((t, i) => { c.fillStyle = '#8f969e'; c.beginPath(); c.arc(W * (0.2 + i * 0.15), H * 0.84, W * 0.022, 0, 7); c.fill(); c.fillStyle = '#222'; c.fillText(t, W * (0.2 + i * 0.15) , H * 0.8); });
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
      this.label(this.scene, 'TB1（制御信号）', 0.07, 0.012, 0.13, 1.017, Z0 + 0.046, { bg: '#fffdf4' });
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
    this.box(1.5, 0.04, 0.9, '#c3c9cf', 1.7, 0.76, 0, S, { metalness: 0.35, roughness: 0.45 });
    for (const z of [-0.4, 0.4]) this.box(1.36, 0.045, 0.045, '#b8bfc6', 1.7, 0.2, z, S, { metalness: 0.75, roughness: 0.38 });
    for (const [x, z] of [[1.0, -0.4], [2.4, -0.4], [1.0, 0.4], [2.4, 0.4]]) { this.box(0.05, 0.72, 0.05, '#b8bfc6', x, 0.38, z, S, { metalness: 0.75, roughness: 0.38 }); this.cyl(0.03, 0.02, '#2b2f34', x, 0.01, z); }
    // コンベア
    const cg = new THREE.Group(); S.add(cg); cg.userData = { comp: 'conv' }; this.pickables.push(cg);
    this.box(1.24, 0.06, 0.02, '#c5ccd3', 1.7, 0.86, 0.13, cg, { metalness: 0.75, roughness: 0.38 });
    this.box(1.24, 0.06, 0.02, '#c5ccd3', 1.7, 0.86, -0.13, cg, { metalness: 0.75, roughness: 0.38 });
    for (const x of [1.15, 2.25]) this.box(0.04, 0.08, 0.3, '#aeb6be', x, 0.82, 0, cg, { metalness: 0.75, roughness: 0.38 });
    const bc = document.createElement('canvas'); bc.width = 256; bc.height = 64;
    const bctx = bc.getContext('2d'); bctx.fillStyle = '#2f3338'; bctx.fillRect(0, 0, 256, 64);
    bctx.fillStyle = '#3f454c'; for (let i = 0; i < 256; i += 32) bctx.fillRect(i, 0, 10, 64);
    this.beltTex = new THREE.CanvasTexture(bc); this.beltTex.wrapS = THREE.RepeatWrapping; this.beltTex.repeat.set(8, 1); this.beltTex.colorSpace = THREE.SRGBColorSpace;
    const belt = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.24), new THREE.MeshStandardMaterial({ map: this.beltTex, roughness: 0.9 }));
    belt.rotation.x = -Math.PI / 2; belt.position.set(1.7, 0.885, 0); belt.receiveShadow = true; cg.add(belt);
    this.rollers = [this.cyl(0.03, 0.24, '#8a939c', 1.1, 0.86, 0, cg, 'z'), this.cyl(0.03, 0.24, '#8a939c', 2.3, 0.86, 0, cg, 'z')];
    // モータ
    { const g = new THREE.Group(); S.add(g); g.userData = { comp: 'motor' }; this.pickables.push(g);
      this.cyl(0.055, 0.16, '#3f7fc4', 1.1, 0.86, -0.26, g, 'z');
      for (let i = 0; i < 9; i++) this.cyl(0.059, 0.004, '#356fae', 1.1, 0.86, -0.2 - i * 0.015, g, 'z');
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
      this.cyl(0.025, 0.2, '#c0c7ce', px, 0.92, 0.3, g, 'z', { metalness: 0.8, roughness: 0.28 });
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
      const tube = (pts, col) => { const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))); const m = new THREE.Mesh(new THREE.TubeGeometry(c, 40, 0.004, 10), this.mat(col, { roughness: 0.35 })); m.castShadow = true; S.add(m); };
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
    this.box(0.045, 1.0, 0.045, '#b8bfc6', 0.72, 0.5, 0.35, g, { metalness: 0.75, roughness: 0.38 });
    this.box(0.26, 0.015, 0.26, '#8f979f', 0.72, 0.008, 0.35, g, { metalness: 0.75, roughness: 0.38 });
    this.box(0.16, 0.3, 0.09, '#d6d8d2', 0.72, 1.15, 0.35, g);
    const z = 0.35 + 0.046;
    this.face(g, 0.155, 0.295, 0.72, 1.15, z, (c, W, H) => {
      c.fillStyle = '#d6d8d2'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#222'; c.font = `bold ${W * 0.07}px sans-serif`; c.textAlign = 'center';
      const t = [['運転', 0.3, 0.42], ['停止', 0.7, 0.42], ['ﾘｾｯﾄ', 0.3, 0.68], ['自動/手動', 0.7, 0.68], ['運転', 0.3, 0.13], ['異常', 0.7, 0.13], ['非常停止', 0.5, 0.97]];
      t.forEach(([s, x, y]) => c.fillText(s, W * x, H * y));
    });
    const btn = (x, y, col) => { this.cyl(0.0195, 0.008, '#c9ced3', x, y, z + 0.004, g, 'z', { metalness: 0.85, roughness: 0.25 }); return this.cyl(0.0155, 0.02, col, x, y, z + 0.01, g, 'z', { roughness: 0.35 }); };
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
    const tube = (pts, r, col) => { const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))); const m = new THREE.Mesh(new THREE.TubeGeometry(c, 60, r, 10), this.mat(col, { roughness: 0.7 })); m.castShadow = true; S.add(m); };
    tube([[0.2, 0.3, 0.05], [0.3, 0.02, 0.15], [0.9, 0.02, 0.2], [1.0, 0.3, 0.2], [1.05, 0.78, 0.2]], 0.012, '#555');
    tube([[0.15, 0.3, 0.0], [0.4, 0.03, 0.25], [0.72, 0.03, 0.35], [0.72, 0.4, 0.38]], 0.01, '#666');
    tube([[0.25, 0.3, -0.05], [0.6, 0.02, 0.6], [2.3, 0.02, 0.6], [2.5, 0.1, 0.5]], 0.012, '#555');
  }

  // 盤内配線：端子（TP）から最寄りの配線ダクトへ。同じ線番（同電位）をまとめて光らせられる
  buildWires() {
    this.scene.updateMatrixWorld(true);
    const DUCT = [1.445, 1.155, 0.78], v = new THREE.Vector3();
    const run = (p, up, node, k, dx = 0) => {
      const kind = wireKind(node), r = kind === 'power' ? 0.0021 : 0.00125;
      const cand = DUCT.filter((d) => (up ? d - 0.027 > p.y : d + 0.027 < p.y));
      const dy = up ? Math.min(...cand) - 0.026 : Math.max(...cand) + 0.026;
      if (!isFinite(dy)) return;
      const s = up ? 1 : -1, zEnd = Z0 + 0.045 + (k % 3) * 0.006;
      const pts = [[p.x, p.y, p.z], [p.x + dx * 0.5, p.y + s * 0.004, p.z + 0.007], [p.x + dx, p.y + s * Math.min(0.02, Math.abs(dy - p.y) * 0.4), p.z + 0.005], [p.x + dx * 1.1, dy - s * 0.012, (p.z + zEnd) / 2 + 0.004], [p.x + dx * 1.1, dy + s * 0.01, zEnd]];
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))), 22, r, 7), this.mat(WIRE_COL[kind], { roughness: 0.45 }));
      this.scene.add(mesh);
      const w = { mesh, node: nodeKey(node), base: mesh.material };
      this.wires.push(w);
      // 圧着端子の絶縁キャップ
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.7, r * 1.7, 0.007, 10), this.mat('#e9e4d2', { roughness: 0.5 }));
      cap.position.set(p.x + dx * 0.25, p.y + s * 0.006, p.z + 0.0055); this.scene.add(cap);
    };
    // CPの一次側：ダクトから機器のすき間を上がり、上側の端子へ回り込む
    const over = (p, gap, node, k) => {
      const kind = wireKind(node), r = kind === 'power' ? 0.0021 : 0.00125, x = gap + (k - 1) * 0.0045, top = p.y + 0.02 + k * 0.005, z = Z0 + 0.03;
      const pts = [[p.x, p.y, p.z], [p.x, p.y + 0.012, p.z + 0.006], [p.x, top, p.z - 0.012], [(p.x + x) / 2, top + 0.003, z + 0.008], [x, top - 0.006, z], [x, p.y - 0.05, z], [x, 1.445 + 0.018, z + 0.01]];
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q)), false, 'centripetal'), 60, r, 7), this.mat(WIRE_COL[kind], { roughness: 0.45 }));
      this.scene.add(mesh); this.wires.push({ mesh, node: nodeKey(node), base: mesh.material });
    };
    const cpX = {}; for (const t of this.tps) if (/^CP/.test(t.userData.tp)) cpX[t.userData.tp] = t.getWorldPosition(new THREE.Vector3()).x;
    const GAP = { CP1: cpX.CP1_P1 - 0.022, CP2: cpX.CP2_1 + 0.0155, CP3: cpX.CP3_T1 + 0.018 };
    // 上向きに出す端子（それ以外は下向き）
    const UP = /^(CP2_1|F1_1|CR\d_A1|MC_(A[12]|L\d)|TB_\d+)$/;
    const cnt = {}, SIDE = { MC_A1: -0.0095, MC_A2: 0.0095, THR_95: -0.0085, THR_96: 0.0085, PLC_L: 0.0115, PLC_N: 0.0085 };
    for (const t of this.tps) {
      const id = t.userData.tp;
      if (/^ELB_.0$|^PE$/.test(id)) continue;
      t.getWorldPosition(v);
      const g = id.replace(/_.*/, ''); const k = (cnt[g] = (cnt[g] || 0) + 1);
      if (/^CP(1_P\d|2_1|3_[RST]1)$/.test(id)) { over(v.clone(), GAP[g], TP[id].node, g === 'CP3' ? 4 - k : k); continue; }
      // PLCのI/O端子は縦に並ぶので、右側へ束ねて下ろす
      const io = g === 'IN' || g === 'OUT';
      run(v.clone(), UP.test(id), TP[id].node, k, io ? 0.0085 - k * 0.0011 : SIDE[id] || 0);
    }
    this.glow = new THREE.MeshStandardMaterial({ color: '#ffd21f', emissive: '#ffb300', emissiveIntensity: 1.5, roughness: 0.4 });
  }

  // 同じ線番の配線と端子を光らせる（null で解除）
  highlightNode(tp) {
    const n = tp ? nodeKey(TP[tp].node) : null;
    if (n === this.hlNode) return;
    this.hlNode = n;
    for (const w of this.wires) w.mesh.material = n && w.node === n ? this.glow : w.base;
  }

  // 講習の5区分（心臓・脳・神経・目・手足）で機器を色分けする。areas: [{color, comps}] / null
  showAreas(areas) {
    if (this.areaG) { this.areaG.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); this.scene.remove(this.areaG); this.areaG = null; }
    if (!areas) return;
    const G = this.areaG = new THREE.Group(); this.scene.add(G);
    for (const a of areas) for (const g of this.pickables) {
      if (!a.comps.includes(g.userData.comp)) continue;
      const b = new THREE.Box3().setFromObject(g).expandByScalar(0.006);
      const sz = b.getSize(new THREE.Vector3()), ct = b.getCenter(new THREE.Vector3());
      const m = new THREE.Mesh(new THREE.BoxGeometry(sz.x, sz.y, sz.z), new THREE.MeshBasicMaterial({ color: a.color, transparent: true, opacity: 0.3, depthWrite: false }));
      m.position.copy(ct);
      const e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), new THREE.LineBasicMaterial({ color: a.color }));
      e.position.copy(ct); G.add(m, e);
    }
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
      if (!mesh) { mesh = this.box(0.084, 0.084, 0.084, '#d99a4a', 0, 0, 0, this.scene, { roughness: 0.75 }); this.workMeshes.set(w.id, mesh); }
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
    // テストポイントの強調（同じ線番の配線も光らせる）
    this.highlightNode(this.testerMode ? (this.hoverTp || (this.cb.lastProbe && this.cb.lastProbe())) : null);
    for (const t of this.tps) {
      t.visible = this.testerMode;
      const sel = this.cb.probeState ? this.cb.probeState(t.userData.tp) : null;
      const hov = this.hoverTp === t.userData.tp;
      t.material.emissive.set(sel === 'red' ? '#ff0000' : sel === 'black' ? '#3050ff' : hov ? '#ffcc00' : this.hlNode && nodeKey(TP[t.userData.tp].node) === this.hlNode ? '#00c2ff' : '#000000');
      t.scale.setScalar(sel ? 1.6 : hov ? 1.9 : this.hlNode && nodeKey(TP[t.userData.tp].node) === this.hlNode ? 1.4 : 1);
    }
  }

  render() {
    if (this.tween) {
      const tw = this.tween; const k = Math.min(1, (performance.now() - tw.t0) / tw.ms); const e = k * (2 - k);
      this.camera.position.lerpVectors(tw.p0, tw.p1, e); this.controls.target.lerpVectors(tw.t0v, tw.t1, e);
      if (k >= 1) this.tween = null;
    }
    this.controls.update();
    if (!this.lite && this.frame++ % 4 === 0) this.renderer.shadowMap.needsUpdate = true;
    this.renderer.render(this.scene, this.camera);
  }

  setView(name, instant = false) {
    const V = {
      all: [[1.0, 1.75, 3.55], [0.93, 0.92, 0]],
      panel: [[-0.02, 1.16, 1.62], [-0.02, 1.13, -0.1]],
      plc: [[-0.17, 1.29, 0.5], [-0.17, 1.24, -0.1]],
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
    this.helper = new THREE.BoxHelper(g, '#ff8a00');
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
      const n = nodeKey(TP[id].node);
      const same = this.tps.filter((t) => nodeKey(TP[t.userData.tp].node) === n).length;
      this.tip.innerHTML = `<b>${TP[id]?.label || id}</b><br>線番 <b style="color:#ffd21f">${n}</b>　${descOf(n)}<br>${same > 1 ? `同じ線番の端子 ${same}か所（水色）・配線（黄色）` : 'ほかに測れる端子なし'}<br><span style="color:#ff8a80">左クリック＝赤</span>　<span style="color:#9fb4ff">右クリック＝黒</span>`;
      this.tip.style.left = (e.clientX - r.left + 12) + 'px'; this.tip.style.top = (e.clientY - r.top + 12) + 'px';
      this.tip.classList.remove('hidden');
      this.renderer.domElement.style.cursor = 'crosshair';
    } else { this.tip.classList.add('hidden'); this.renderer.domElement.style.cursor = ''; }
  }
}
