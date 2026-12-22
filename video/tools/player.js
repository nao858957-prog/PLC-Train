// 元スライドの図解・自作イラストを大きく見せる動画プレーヤー。
// 原稿の指示（どの図のどのラベルを見せるか、どのポイントを強調するか）に従って描画する。
// V.init(timeline, meta) のあと V.seek(秒) を呼ぶと、その時刻の画面を描画する（決定的に再現可能）。
(function () {
  const V = (window.V = {});
  const VW = 1160, VH = 780;
  const ease = x => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, p) => a + (b - a) * p;
  const norm = s => (s || '').replace(/[\s　]/g, '');
  let TL, META, slides = [], plan = [], E = {}, missing = [];

  function el(tag, attrs, parent, html) { const e = document.createElement(tag); Object.assign(e, attrs || {}); if (html != null) e.innerHTML = html; (parent || document.body).appendChild(e); return e; }

  function zoneArt(hi) {
    const z = [['心臓・血管', '電源・電線', '#F87171'], ['脳', 'PLC', '#60A5FA'], ['神経・筋肉', 'リレー・コンタクタ', '#FBBF24'], ['触覚・目', 'スイッチ・センサ', '#4ADE80'], ['手足', 'シリンダ・モータ', '#A78BFA']];
    const box = [[60, 60, 150, 110], [230, 60, 150, 110], [60, 190, 320, 110], [60, 320, 320, 100], [60, 440, 320, 100]];
    let s = `<svg viewBox="0 0 720 600" width="720" height="600" font-family="Noto Sans JP, sans-serif">
      <rect x="20" y="20" width="400" height="560" rx="18" fill="#1E293B" stroke="#475569" stroke-width="4"/>
      <rect x="40" y="40" width="360" height="520" rx="10" fill="#0F172A" stroke="#334155" stroke-width="2"/>`;
    z.forEach((q, i) => { const b = box[i], on = i === hi;
      s += `<g class="tz"><rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" rx="10" fill="${q[2]}" fill-opacity="${on ? 0.95 : 0.25}" stroke="${q[2]}" stroke-width="${on ? 5 : 2}" class="${on ? 'pulse' : ''}"/>
        <text x="${b[0] + b[2] / 2}" y="${b[1] + b[3] / 2 - 4}" font-size="22" font-weight="900" fill="${on ? '#0F172A' : '#E2E8F0'}" text-anchor="middle">${i + 1}. ${q[0]}</text>
        <text x="${b[0] + b[2] / 2}" y="${b[1] + b[3] / 2 + 26}" font-size="17" font-weight="700" fill="${on ? '#0F172A' : '#94A3B8'}" text-anchor="middle">${q[1]}</text></g>`; });
    return s + `<text x="560" y="300" font-size="22" font-weight="700" fill="#5EEAD4" text-anchor="middle">制御盤＝</text><text x="560" y="336" font-size="22" font-weight="700" fill="#5EEAD4" text-anchor="middle">人間の体</text>
      <path d="M440 318 H500" stroke="#5EEAD4" stroke-width="3" stroke-dasharray="8 6" class="flow"/></svg>`;
  }

  // ラベル文字列から、それを囲む「枠」の位置（レイヤー内座標）を探す
  function findBox(layer, label) {
    const want = norm(label);
    const lr = layer.getBoundingClientRect();
    const rel = r => [r.left - lr.left, r.top - lr.top, r.width, r.height];
    const cands = [];
    layer.querySelectorAll('text').forEach(t => { if (norm(t.textContent).includes(want)) cands.push(t); });
    layer.querySelectorAll('*').forEach(e => {
      if (e instanceof SVGElement) return;
      const own = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('');
      if (norm(own).includes(want) || (norm(e.textContent).includes(want) && e.children.length === 0)) cands.push(e);
    });
    if (!cands.length) return null;
    cands.sort((a, b) => norm(a.textContent).length - norm(b.textContent).length);
    const t = cands[0];
    const tr = t.getBoundingClientRect();
    const cx = tr.left + tr.width / 2, cy = tr.top + tr.height / 2;
    const total = lr.width * lr.height;
    if (t instanceof SVGElement) {
      // 文字を含む枠のうち、図の幅の半分以上ある「区画」を優先して選ぶ（前後の文脈が見えるように）
      const svg = t.ownerSVGElement; let best = null, ba = 1e12, wide = null, wa = 1e12;
      svg.querySelectorAll('rect').forEach(r => {
        const b = r.getBoundingClientRect(), a = b.width * b.height;
        if (cx >= b.left && cx <= b.right && cy >= b.top && cy <= b.bottom && a < total * 0.55 && a >= tr.width * tr.height && b.width >= tr.width * 0.8) {
          if (a < ba) { ba = a; best = b; }
          if (b.width >= lr.width * 0.5 && a < wa) { wa = a; wide = b; }
        }
      });
      const mark = best || { left: tr.left - 8, top: tr.top - 6, width: tr.width + 16, height: tr.height + 12 };
      const zoom = wide || best || { left: tr.left - 30, top: tr.top - 20, width: tr.width + 60, height: tr.height + 40 };
      return { zoom: rel(zoom), mark: rel(mark) };
    }
    let e = t, mark = null;
    while (e && e !== layer) {
      const cs = getComputedStyle(e), b = e.getBoundingClientRect();
      const boxy = parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderLeftWidth) > 0 || (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)');
      if (b.width * b.height > total * 0.6) break;
      if (boxy && !mark) mark = rel(b);
      if (boxy && b.width >= lr.width * 0.5) return { zoom: rel(b), mark: mark };
      e = e.parentElement;
    }
    return { zoom: mark || rel(tr), mark: mark || rel(tr) };
  }

  V.init = function (tl, meta) {
    TL = tl; META = meta;
    const scalers = [...document.querySelectorAll('.slide-scaler')];
    const st = el('div', { id: 'vStage' }, document.body);
    E.head = el('div', { id: 'vHead' }, st, '<div class="badge"></div><div class="title"></div>');
    E.no = el('div', { id: 'vSlideNo' }, st);
    E.vis = el('div', { id: 'vVis' }, st);
    E.dia = el('div', { id: 'vDia', className: 'vLayer' }, E.vis);
    E.ill = el('div', { id: 'vIll', className: 'vLayer' }, E.vis);
    E.mark = el('div', { id: 'vMark' }, E.vis);
    E.pts = el('div', { id: 'vPts' }, st);
    E.sub = el('div', { id: 'vSub' }, st, '<span></span>');
    E.prog = el('div', { id: 'vProg' }, st);
    E.title = el('div', { className: 'v-card' }, st,
      `<div class="k1">${meta.series}</div><div class="k2">${meta.title}</div><div class="k3">${meta.subtitle}</div>
       <div class="k4"><span class="pill">${meta.part}</span></div><div class="art">${zoneArt(meta.zone)}</div>`);
    E.end = el('div', { className: 'v-card' }, st,
      `<div class="k1">${meta.series}　${meta.part}</div><div class="k2">おつかれさまでした</div><div class="k3">${meta.next}</div>
       <div class="credit">${meta.credit}</div><div class="art">${zoneArt(meta.zone)}</div>`);
    const ill = (window.ILLUST || {})[meta.chapter] || [];
    // 各スライドの図解を取り出しておく
    scalers.forEach((sc, i) => {
      const s = sc.querySelector('.slide');
      const d = s.querySelector('.diagram-box');
      slides[i] = {
        badge: (s.querySelector('.chapter-badge') || {}).textContent || meta.series,
        title: ((s.querySelector('.slide-title') || {}).textContent || meta.title.replace(/<br>/g, ' ')).trim(),
        dia: d, ill: ill[i] ? ill[i][1](ill[i][0]) : '',
      };
      d.remove();
      sc.style.display = 'none';
    });
    // 計測してカメラ計画を作る
    tl.slides.forEach((S, i) => {
      const sl = slides[i];
      E.dia.innerHTML = ''; E.dia.appendChild(sl.dia);
      E.ill.innerHTML = sl.ill;
      E.dia.style.transform = E.ill.style.transform = 'none';
      const dh = sl.dia.getBoundingClientRect().height;
      sl.size = { d: [478, dh], i: [478, 174] };
      sl.boxes = {};
      S.sentences.forEach((se, k) => {
        const c = se.cue || {};
        if (c.label) {
          const key = c.view + ':' + c.label;
          if (!(key in sl.boxes)) {
            const b = findBox(c.view === 'i' ? E.ill : E.dia, c.label);
            sl.boxes[key] = b;
            if (!b) missing.push(`スライド${i + 1}: ${key}`);
          }
        }
      });
      plan[i] = buildPlan(S, sl);
    });
    E.dia.innerHTML = ''; E.ill.innerHTML = '';
    V.duration = tl.duration;
    return { slides: plan.length, missing };
  };

  function fitBase(size) { return Math.min(VW / size[0], VH / size[1]) * 0.94; }

  function camFor(sl, view, label) {
    const size = sl.size[view], base = fitBase(size);
    const full = { z: base, x: (VW - size[0] * base) / 2, y: (VH - size[1] * base) / 2 };
    if (!label || view === 'i') return full;   // イラストは小さいので常に全体を見せる
    const bb = sl.boxes[view + ':' + label];
    if (!bb) return full;
    const b = bb.zoom;
    const pad = 12;
    let z = Math.min(VW / (b[2] + pad * 2), VH / (b[3] + pad * 2)) * 0.72;
    const fitW = VW / (b[2] + pad * 2) * 0.98;          // 枠の幅が切れない倍率
    z = clamp(z, Math.min(base * 1.15, fitW), Math.min(base * 1.75, Math.max(base, fitW)));
    let x = VW / 2 - (b[0] + b[2] / 2) * z, y = VH / 2 - (b[1] + b[3] / 2) * z;
    const cw = size[0] * z, ch = size[1] * z;
    x = cw <= VW ? (VW - cw) / 2 : clamp(x, VW - cw, 0);
    y = ch <= VH ? (VH - ch) / 2 : clamp(y, VH - ch, 0);
    return { z, x, y };
  }

  function buildPlan(S, sl) {
    const keys = [];
    let view = 'd', label = null, pt = 0;
    const firstSeen = {};
    S.sentences.forEach((se, k) => {
      const c = se.cue || {};
      if (c.view) { view = c.view; label = c.label || null; }
      if (c.point) pt = c.point;
      if (pt && !(pt in firstSeen)) firstSeen[pt] = se.start - 0.2;
      const t = k === 0 ? S.start : se.start - 0.3;
      keys.push({ t, view, label, pt, cam: camFor(sl, view, label) });
    });
    if (!keys.length) keys.push({ t: S.start, view: 'd', label: null, pt: 0, cam: camFor(sl, 'd', null) });
    // 各キーの開始値（直前の補間結果）
    const TR = 0.9;
    keys.forEach((k, i) => {
      if (i === 0) { k.from = k.cam; return; }
      const p = keys[i - 1];
      if (p.view !== k.view) { k.from = k.cam; return; }   // 画面切替はクロスフェード
      const q = ease((k.t - p.t) / TR);
      k.from = { z: lerp(p.from.z, p.cam.z, q), x: lerp(p.from.x, p.cam.x, q), y: lerp(p.from.y, p.cam.y, q) };
    });
    // ポイントの表示時刻
    const n = S.points.length, reveal = [];
    for (let j = 1; j <= n; j++) reveal[j] = firstSeen[j] != null ? firstSeen[j] : null;
    let last = S.start + 0.8;
    for (let j = 1; j <= n; j++) { if (reveal[j] == null) reveal[j] = last; last = reveal[j]; }
    return { S, sl, keys, TR, reveal };
  }

  let shown = -2;
  function show(i) {
    if (shown === i) return;
    shown = i;
    E.title.style.display = i === -1 ? 'block' : 'none';
    E.end.style.display = i === 99 ? 'block' : 'none';
    const main = i >= 0 && i < 99;
    [E.head, E.no, E.vis, E.pts].forEach(e => e.style.display = main ? 'block' : 'none');
    if (!main) { E.dia.innerHTML = ''; E.ill.innerHTML = ''; return; }
    const P = plan[i], sl = P.sl;
    E.head.querySelector('.badge').textContent = sl.badge;
    E.head.querySelector('.title').textContent = sl.title;
    E.no.innerHTML = `<b>${i + 1}</b> / ${plan.length}`;
    E.dia.innerHTML = ''; E.dia.appendChild(sl.dia);
    E.ill.innerHTML = sl.ill;
    E.pts.innerHTML = '<div class="ph">ポイント</div>' + P.S.points.map(p => `<div class="pt">${p}</div>`).join('');
    if (typeof window.resizeRelay3D === 'function') try { window.resizeRelay3D(); } catch (e) { }
  }

  function setAnimTime(local) {
    for (const a of document.getAnimations()) { try { a.pause(); a.currentTime = Math.max(0, local * 1000); } catch (e) { } }
  }

  function cardAnim(card, lt) {
    card.querySelectorAll('.k1, .k2, .k3, .k4, .credit').forEach((p, i) => { const q = ease((lt - 0.3 - i * 0.35) / 0.8); p.style.opacity = q; p.style.transform = `translateY(${(1 - q) * 30}px)`; });
    const art = card.querySelector('.art');
    if (art) { const q = ease((lt - 0.2) / 1.2); art.style.opacity = q; art.style.transform = `translateX(${(1 - q) * 60}px)`; }
    card.querySelectorAll('.tz').forEach((g, i) => { g.style.opacity = ease((lt - 0.8 - i * 0.3) / 0.6); });
  }

  function subAt(S, t) {
    let txt = '';
    for (const se of S.sentences) for (const sb of se.subs) if (t >= sb.start - 0.05 && t < sb.end + 0.3) txt = sb.text;
    return txt;
  }

  V.seek = function (t) {
    E.prog.style.width = (1920 * t / TL.duration).toFixed(1) + 'px';
    const span = E.sub.firstChild;
    if (t < TL.title.end) {
      show(-1); setAnimTime(t); cardAnim(E.title, t); E.title.style.opacity = clamp((TL.title.end - t) / 0.5, 0, 1);
      span.textContent = ''; return;
    }
    if (t >= TL.end.start) {
      const lt = t - TL.end.start; show(99); setAnimTime(lt); cardAnim(E.end, lt); E.end.style.opacity = clamp(lt / 0.5, 0, 1);
      span.textContent = ''; return;
    }
    let i = 0; while (i + 1 < plan.length && plan[i + 1].S.start <= t) i++;
    const P = plan[i], S = P.S, lt = t - S.start;
    show(i); setAnimTime(lt);
    if (typeof camTheta !== 'undefined') camTheta = 0.58 + 0.55 * Math.sin(lt * 0.22);
    // スライド切替のフェード
    const fin = ease(lt / 0.5), fout = clamp((S.end - t) / 0.35, 0, 1);
    const vis = Math.min(fin, fout);
    E.vis.style.opacity = E.pts.style.opacity = vis.toFixed(3);
    E.head.style.opacity = vis.toFixed(3);
    E.head.style.transform = `translateX(${((1 - fin) * -30).toFixed(1)}px)`;
    // カメラ
    let k = 0; while (k + 1 < P.keys.length && P.keys[k + 1].t <= t) k++;
    const K = P.keys[k], q = ease((t - K.t) / P.TR);
    const cam = { z: lerp(K.from.z, K.cam.z, q), x: lerp(K.from.x, K.cam.x, q), y: lerp(K.from.y, K.cam.y, q) };
    const prev = k > 0 ? P.keys[k - 1] : null;
    const xf = prev && prev.view !== K.view ? ease((t - K.t) / 0.6) : 1;
    const tf = c => `translate(${c.x.toFixed(2)}px, ${c.y.toFixed(2)}px) scale(${c.z.toFixed(4)})`;
    const layer = v => v === 'i' ? E.ill : E.dia;
    const cur = layer(K.view), oth = layer(K.view === 'i' ? 'd' : 'i');
    cur.style.transform = tf(cam);
    cur.style.opacity = xf.toFixed(3);
    if (prev && prev.view !== K.view && xf < 1) { oth.style.transform = tf(prev.cam); oth.style.opacity = (1 - xf).toFixed(3); }
    else oth.style.opacity = '0';
    // 図解は最初に左から描き出す
    const w = ease((lt - 0.2) / 1.1);
    E.dia.style.clipPath = w >= 1 ? 'none' : `inset(0 ${((1 - w) * 100).toFixed(1)}% 0 0)`;
    // ポイント
    const items = E.pts.querySelectorAll('.pt');
    items.forEach((it, j) => {
      const r = P.reveal[j + 1]; const p = ease((t - r) / 0.5);
      it.style.opacity = clamp(p, 0, 1).toFixed(3);
      it.style.transform = `translateX(${((1 - p) * 40).toFixed(1)}px)`;
      it.classList.toggle('on', K.pt === j + 1);
    });
    // 話している枠を色付きの枠線で示す
    const bb = K.view === 'd' && K.label ? P.sl.boxes['d:' + K.label] : null;
    if (bb && bb.mark) {
      const m = bb.mark, a = ease((t - K.t - 0.5) / 0.5) * xf;
      E.mark.style.display = 'block';
      E.mark.style.left = (cam.x + m[0] * cam.z - 6).toFixed(1) + 'px';
      E.mark.style.top = (cam.y + m[1] * cam.z - 6).toFixed(1) + 'px';
      E.mark.style.width = (m[2] * cam.z + 12).toFixed(1) + 'px';
      E.mark.style.height = (m[3] * cam.z + 12).toFixed(1) + 'px';
      E.mark.style.opacity = clamp(a, 0, 1).toFixed(3);
    } else E.mark.style.display = 'none';
    const txt = subAt(S, t);
    if (span.textContent !== txt) span.textContent = txt;
  };
})();
