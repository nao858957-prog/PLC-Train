// 元スライド(HTML)を動画用に演出するプレーヤー。
// V.init(timeline, meta) のあと V.seek(秒) を呼ぶと、その時刻の画面を描画する（決定的に再現可能）。
(function () {
  const V = (window.V = {});
  const B = 1664 / 1280;          // スライド→ビューポートの基本倍率
  const VW = 1664, VH = 936;
  const ease = x => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, p) => a + (b - a) * p;

  // ---- テキスト類似度（文と要素の対応づけ用） ----
  const norm = s => (s || '').replace(/[\s、。，．・：:；;！!？?「」『』（）()【】［］\[\]〜～➔→⇒…\/＋+－\-=＝%％]/g, '');
  const grams = s => { s = norm(s); const g = new Set(); for (let i = 0; i < s.length - 1; i++) { const b = s.substr(i, 2); if (!/^[ぁ-ん]{2}$/.test(b)) g.add(b); } return g; };
  const shared = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n; };

  let TL, META, scalers, slides, plan = [], els = {};

  function el(tag, attrs, parent, html) { const e = document.createElement(tag); Object.assign(e, attrs || {}); if (html != null) e.innerHTML = html; (parent || document.body).appendChild(e); return e; }

  function unitsOf(slide) {
    const out = [];
    const L = slide.querySelector('.content-left');
    const pushText = e => out.push({ el: e, kind: 'text' });
    if (L) for (const ch of L.children) {
      if (ch.tagName === 'UL' || ch.tagName === 'OL') [...ch.children].forEach(pushText);
      else if (ch.classList.contains('section-group')) {
        for (const c of ch.children) { if (c.tagName === 'UL') [...c.children].forEach(pushText); else pushText(c); }
      } else pushText(ch);
    }
    const R = slide.querySelector('.visual-right-col');
    if (R) for (const ch of R.children) out.push({ el: ch, kind: ch.classList.contains('photo-slot') ? 'photo' : 'diagram' });
    return out;
  }

  function zoneArt(hi) {
    const z = [['心臓・血管', '電源・電線', '#F87171'], ['脳', 'PLC', '#60A5FA'], ['神経・筋肉', 'リレー・コンタクタ', '#FBBF24'], ['触覚・目', 'スイッチ・センサ', '#4ADE80'], ['手足', 'シリンダ・モータ', '#A78BFA']];
    let s = `<svg viewBox="0 0 720 600" width="720" height="600" font-family="Noto Sans JP, sans-serif">
      <rect x="20" y="20" width="400" height="560" rx="18" fill="#1E293B" stroke="#475569" stroke-width="4"/>
      <rect x="40" y="40" width="360" height="520" rx="10" fill="#0F172A" stroke="#334155" stroke-width="2"/>`;
    const box = [[60, 60, 150, 110], [230, 60, 150, 110], [60, 190, 320, 110], [60, 320, 320, 100], [60, 440, 320, 100]];
    z.forEach((q, i) => {
      const b = box[i], on = i === hi;
      s += `<g class="tz tz${i}" ${on ? '' : ''}><rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" rx="10" fill="${q[2]}" fill-opacity="${on ? 0.95 : 0.25}" stroke="${q[2]}" stroke-width="${on ? 5 : 2}" class="${on ? 'pulse' : ''}"/>
        <text x="${b[0] + b[2] / 2}" y="${b[1] + b[3] / 2 - 4}" font-size="22" font-weight="900" fill="${on ? '#0F172A' : '#E2E8F0'}" text-anchor="middle">${i + 1}. ${q[0]}</text>
        <text x="${b[0] + b[2] / 2}" y="${b[1] + b[3] / 2 + 26}" font-size="17" font-weight="700" fill="${on ? '#0F172A' : '#94A3B8'}" text-anchor="middle">${q[1]}</text></g>`;
    });
    s += `<text x="560" y="300" font-size="22" font-weight="700" fill="#5EEAD4" text-anchor="middle">制御盤＝</text><text x="560" y="336" font-size="22" font-weight="700" fill="#5EEAD4" text-anchor="middle">人間の体</text>
      <path d="M440 318 H500" stroke="#5EEAD4" stroke-width="3" stroke-dasharray="8 6" class="flow"/></svg>`;
    return s;
  }

  V.init = function (tl, meta) {
    TL = tl; META = meta;
    scalers = [...document.querySelectorAll('.slide-scaler')];
    slides = scalers.map(s => s.querySelector('.slide'));
    // ステージ構築
    const st = el('div', { id: 'vStage' }, document.body);
    els.vp = el('div', { id: 'vViewport' }, st);
    els.cam = el('div', { id: 'vCam' }, els.vp);
    els.fade = el('div', { id: 'vFade' }, els.vp);
    els.sub = el('div', { id: 'vSub' }, st, '<span></span>');
    els.subSpan = els.sub.firstChild;
    els.prog = el('div', { id: 'vProg' }, st);
    els.brand = el('div', { id: 'vBrand' }, st, meta.brand);
    els.no = el('div', { id: 'vSlideNo' }, st);
    scalers.forEach(sc => { els.cam.appendChild(sc); sc.style.display = 'none'; });
    // タイトルカード
    els.title = el('div', { className: 'v-card', id: 'vTitle' }, st,
      `<div class="k1">${meta.series}</div><div class="k2">${meta.title}</div><div class="k3">${meta.subtitle}</div>
       <div class="k4"><span class="pill">${meta.part}</span></div><div class="art">${zoneArt(meta.zone)}</div>`);
    els.end = el('div', { className: 'v-card', id: 'vEnd' }, st,
      `<div class="k1">${meta.series}　${meta.part}</div><div class="k2">おつかれさまでした</div><div class="k3">${meta.next}</div>
       <div class="credit">${meta.credit}</div><div class="art">${zoneArt(meta.zone)}</div>`);
    // 写真枠をイラストへ差し替え
    const ill = (window.ILLUST || {})[meta.chapter] || [];
    slides.forEach((s, i) => {
      const slot = s.querySelector('.photo-slot');
      if (slot && ill[i]) { slot.innerHTML = ill[i][1](ill[i][0]); slot.classList.add('v-ill'); slot.onclick = null; }
    });
    // 各スライドを計測して演出プランを作る
    els.cam.style.transform = 'none';
    tl.slides.forEach((S, i) => {
      scalers.forEach((sc, k) => { sc.style.display = k === i ? 'block' : 'none'; slides[k].classList.toggle('active', k === i); });
      const s = slides[i];
      const o = s.getBoundingClientRect();
      const units = unitsOf(s).map(u => {
        const r = u.el.getBoundingClientRect();
        return Object.assign(u, { box: [r.left - o.left, r.top - o.top, r.width, r.height], g: grams(u.el.textContent) });
      });
      const head = [...s.querySelectorAll('.chapter-badge, .slide-title, .slide-num-badge')];
      plan[i] = buildPlan(S, units, head);
    });
    els.cam.style.transform = '';
    V.duration = tl.duration;
    return { slides: plan.length };
  };

  function buildPlan(S, units, head) {
    const dur = S.end - S.start;
    const sents = S.sentences;
    // 文ごとに最も関係の深い要素を選ぶ
    const best = sents.map(se => {
      const g = grams(se.text); let bi = -1, bs = 0;
      units.forEach((u, k) => { const n = shared(g, u.g); const sc = n / Math.sqrt(Math.max(8, u.g.size)); if (n >= 3 && sc > bs) { bs = sc; bi = k; } });
      return bi;
    });
    const t0 = S.start + 0.5;
    units.forEach((u, k) => {
      const first = best.indexOf(k);
      u.match = first >= 0 ? Math.max(t0, sents[first].start - 0.35) : null;
    });
    let prev = t0;
    units.forEach(u => {
      if (u.kind === 'text') { u.reveal = u.match != null ? u.match : prev; prev = Math.max(prev, u.reveal); }
      else if (u.kind === 'diagram') u.reveal = Math.min(u.match != null ? u.match : 1e9, S.start + 1.2);
      else u.reveal = u.match != null ? Math.min(u.match, S.start + dur * 0.55) : S.start + dur * 0.4;
    });
    // テキストは上から順に出す（後の要素が先に出る場合は、前の要素も同時に出す）
    const tx = units.filter(u => u.kind === 'text');
    for (let k = tx.length - 2; k >= 0; k--) tx[k].reveal = Math.min(tx[k].reveal, tx[k + 1].reveal);
    // カメラのキーフレーム
    //  文章を説明している間は全体表示のまま該当箇所を枠で強調し、
    //  図解・イラストの説明に入ったら、そこへズームする。
    const scoreOf = (se, kind) => { const g = grams(se.text); let bi = -1, bs = 0;
      units.forEach((u, k) => { if (u.kind !== kind) return; const n = shared(g, u.g); if (n > bs) { bs = n; bi = k; } }); return [bi, bs]; };
    const zoomTo = (k, zmax) => { const b = units[k].box, pad = 18;
      return { z: clamp(Math.min(1280 / (b[2] + pad * 2), 720 / (b[3] + pad * 2)) * 0.94, 1, zmax), cx: b[0] + b[2] / 2, cy: b[1] + b[3] / 2 }; };
    const plan = sents.map((se, k) => ({ focus: best[k], z: 1, cx: 640, cy: 360 }));
    if (sents.length >= 2) {
      const di = units.findIndex(u => u.kind === 'diagram'), pi = units.findIndex(u => u.kind === 'photo');
      const used = new Set();
      const pick = (kind, uidx, zmax, fallback) => {
        if (uidx < 0) return;
        let bk = -1, bsc = 1;
        sents.forEach((se, k) => { if (used.has(k)) return; const [, sc] = scoreOf(se, kind); if (sc > bsc) { bsc = sc; bk = k; } });
        if (bk < 0 && fallback != null && !used.has(fallback)) bk = fallback;
        if (bk < 0) return;
        used.add(bk); Object.assign(plan[bk], zoomTo(uidx, zmax), { focus: uidx });
      };
      pick('diagram', di, 1.65, Math.min(sents.length - 1, 1));
      if (sents.length >= 3) pick('photo', pi, 2.1, null);
    }
    const keys = [{ t: S.start, z: 1, cx: 640, cy: 360, focus: -1 }];
    let lastKey = keys[0];
    plan.forEach((q, k) => {
      const se = sents[k];
      const t = Math.max(S.start + 1.6, se.start - 0.25);
      if (q.focus !== lastKey.focus || q.z !== lastKey.z) { lastKey = { t, z: q.z, cx: q.cx, cy: q.cy, focus: q.focus }; keys.push(lastKey); }
      // ズームは長くても約10秒で全体表示へ戻す
      if (q.z > 1 && se.end - t > 11) { lastKey = { t: t + 10, z: 1, cx: 640, cy: 360, focus: q.focus }; keys.push(lastKey); }
    });
    keys.push({ t: Math.max(S.end - 1.6, keys[keys.length - 1].t + 1), z: 1, cx: 640, cy: 360, focus: -1 });
    keys.sort((a, b) => a.t - b.t);
    // 各キーの開始値（直前の補間結果）を求めておく
    const TR = 1.0;
    let cur = { z: 1, cx: 640, cy: 360 };
    keys.forEach((k, i) => {
      if (i === 0) { k.from = { ...cur }; return; }
      const p = keys[i - 1]; const q = ease((k.t - p.t) / TR);
      cur = { z: lerp(p.from.z, p.z, q), cx: lerp(p.from.cx, p.cx, q), cy: lerp(p.from.cy, p.cy, q) };
      k.from = cur;
    });
    return { S, units, head, keys, TR };
  }

  function camAt(P, t) {
    let i = 0; while (i + 1 < P.keys.length && P.keys[i + 1].t <= t) i++;
    const k = P.keys[i]; const q = ease((t - k.t) / P.TR);
    return { z: lerp(k.from.z, k.z, q), cx: lerp(k.from.cx, k.cx, q), cy: lerp(k.from.cy, k.cy, q), focus: k.focus, fq: q };
  }

  let shown = -2;
  function show(idx) {
    if (idx === shown) return;
    shown = idx;
    els.title.style.display = idx === -1 ? 'block' : 'none';
    els.end.style.display = idx === 99 ? 'block' : 'none';
    els.vp.style.display = idx >= 0 && idx < 99 ? 'block' : 'none';
    scalers.forEach((sc, k) => { sc.style.display = k === idx ? 'block' : 'none'; slides[k].classList.toggle('active', k === idx); });
  }

  function setAnimTime(local) {
    for (const a of document.getAnimations()) { try { a.pause(); a.currentTime = Math.max(0, local * 1000); } catch (e) { } }
  }

  function cardAnim(card, lt) {
    const parts = card.querySelectorAll('.k1, .k2, .k3, .k4, .credit');
    parts.forEach((p, i) => { const q = ease((lt - 0.3 - i * 0.35) / 0.8); p.style.opacity = q; p.style.transform = `translateY(${(1 - q) * 30}px)`; });
    const art = card.querySelector('.art');
    if (art) { const q = ease((lt - 0.2) / 1.2); art.style.opacity = q; art.style.transform = `translateX(${(1 - q) * 60}px)`; }
    card.querySelectorAll('.tz').forEach((g, i) => { const q = ease((lt - 0.8 - i * 0.3) / 0.6); g.style.opacity = q; });
  }

  V.seek = function (t) {
    const T0 = TL.title, TE = TL.end;
    els.prog.style.width = (1920 * t / TL.duration).toFixed(1) + 'px';
    // タイトル
    if (t < T0.end) {
      show(-1); setAnimTime(t); cardAnim(els.title, t);
      els.title.style.opacity = clamp((T0.end - t) / 0.5, 0, 1);
      els.subSpan.textContent = ''; els.no.innerHTML = ''; return;
    }
    if (t >= TE.start) {
      show(99); const lt = t - TE.start; setAnimTime(lt); cardAnim(els.end, lt);
      els.end.style.opacity = clamp(lt / 0.5, 0, 1);
      els.subSpan.textContent = ''; els.no.innerHTML = ''; return;
    }
    let i = 0; while (i + 1 < plan.length && plan[i + 1].S.start <= t) i++;
    const P = plan[i], S = P.S, lt = t - S.start;
    show(i); setAnimTime(lt);
    // 第3章の3Dリレーモデルは、ゆっくり視点を回して立体感を見せる
    if (typeof camTheta !== 'undefined') camTheta = 0.58 + 0.55 * Math.sin(lt * 0.22);
    els.no.innerHTML = `<b>${i + 1}</b>/ ${plan.length}`;
    // スライド切替のフェード
    const fin = clamp(1 - lt / 0.45, 0, 1), fout = clamp(1 - (S.end - t) / 0.35, 0, 1);
    els.fade.style.opacity = Math.max(fin, fout).toFixed(3);
    // 見出し
    P.head.forEach((h, k) => { const q = ease((lt - 0.15 - k * 0.12) / 0.6); h.style.opacity = q; h.style.transform = `translateX(${(1 - q) * -28}px)`; });
    // カメラ
    const c = camAt(P, t);
    const kb = 1;
    const Z = B * c.z * kb;
    let tx = VW / 2 - c.cx * Z, ty = VH / 2 - c.cy * Z;
    tx = clamp(tx, VW - 1280 * Z, 0); ty = clamp(ty, VH - 720 * Z, 0);
    els.cam.style.transform = `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${Z.toFixed(4)})`;
    // 要素の出現・強調
    const zoomOn = clamp((c.z - 1) / 0.12, 0, 1);
    P.units.forEach((u, k) => {
      const dt = t - u.reveal;
      const isF = c.focus === k;
      const dim = c.focus >= 0 && !isF ? 1 - 0.55 * zoomOn : 1;
      if (u.kind === 'diagram') {
        const q = ease(dt / 1.3);
        u.el.style.clipPath = q >= 1 ? 'none' : `inset(0 ${((1 - q) * 100).toFixed(1)}% 0 0 round 8px)`;
        u.el.style.opacity = (Math.min(1, dt / 0.3 + 0.0001) * dim).toFixed(3);
      } else if (u.kind === 'photo') {
        const q = ease(dt / 0.7);
        u.el.style.opacity = (clamp(q, 0, 1) * dim).toFixed(3);
        u.el.style.transform = `scale(${(0.92 + 0.08 * q).toFixed(3)})`;
      } else {
        const q = ease(dt / 0.6);
        u.el.style.opacity = (clamp(q, 0, 1) * dim).toFixed(3);
        u.el.style.transform = `translateY(${((1 - q) * 18).toFixed(1)}px)`;
      }
      const hl = isF ? clamp(c.fq * 1.5, 0, 1) : 0;
      u.el.style.boxShadow = hl > 0 ? `0 0 0 3px rgba(0,159,168,${(0.85 * hl).toFixed(2)}), 0 6px 22px rgba(0,159,168,${(0.28 * hl).toFixed(2)})` : 'none';
      if (u.kind === 'text') u.el.style.borderRadius = '6px';
      if (u.kind === 'text') u.el.style.backgroundColor = hl > 0 ? `rgba(230,246,247,${(0.65 * hl).toFixed(2)})` : '';
    });
    // 字幕
    let txt = '';
    for (const se of S.sentences) for (let k = 0; k < se.subs.length; k++) {
      const sb = se.subs[k];
      if (t >= sb.start - 0.05 && t < sb.end + 0.3) txt = sb.text;
    }
    if (els.subSpan.textContent !== txt) els.subSpan.textContent = txt;
  };
})();
