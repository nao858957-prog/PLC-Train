// デバッグ用ツールウィンドウ：デバイス一括モニタ・現在値変更・検索・クロスリファレンス・コメント編集
import { h, toast, win } from '../ui.js';
import { parseDev, rungStartSteps, findRungs, COLS } from '../plc/plc.js';

export function openDevMon(ed, start = 'X0') {
  ed.emit('devmon');
  const inp = h('input', { value: start, class: 'dev-in' });
  const table = h('table', { class: 'tbl devmon' });
  const fmt = h('select', {}, h('option', { value: 'dec' }, '10進'), h('option', { value: 'hex' }, '16進'));
  let w;
  const render = () => {
    if (!document.body.contains(table)) return;
    const d = parseDev(inp.value);
    const plc = ed.online.plc;
    if (!d) { table.innerHTML = '<tr><td>デバイスを入力してください（例 X0, Y20, M0, D0, T0）</td></tr>'; return requestAnimationFrame(render); }
    const isWord = ['D', 'SD'].includes(d.type);
    const isTC = ['T', 'C'].includes(d.type);
    let html = '';
    const hex = d.type === 'X' || d.type === 'Y' || d.type === 'B';
    if (isWord || isTC) {
      html += `<tr><th>デバイス</th>${isTC ? '<th>接点</th><th>コイル</th>' : ''}<th>現在値</th><th>コメント</th></tr>`;
      for (let i = 0; i < 16; i++) {
        const name = d.type + (d.n + i);
        const v = plc.getWord(name);
        const vs = fmt.value === 'hex' ? (v & 0xffff).toString(16).toUpperCase().padStart(4, '0') + 'H' : v;
        const cont = isTC ? `<td class="${plc.getBit(name) ? 'b1' : 'b0'}">${plc.getBit(name) ? 1 : 0}</td><td>${(d.type === 'T' ? plc.mem.TC : plc.mem.CC)[d.n + i]}</td>` : '';
        html += `<tr><td class="dn">${name}</td>${cont}<td class="num">${vs}</td><td class="cm">${ed.prog.comments?.[name] || ''}</td></tr>`;
      }
    } else {
      const base = hex ? d.n & ~0xF : Math.floor(d.n / 16) * 16;
      html += '<tr><th>デバイス</th>' + [...Array(16)].map((_, i) => `<th>${(15 - i).toString(16).toUpperCase()}</th>`).join('') + '</tr>';
      for (let row = 0; row < 8; row++) {
        const b = base + row * 16;
        const nm = d.type + (hex ? b.toString(16).toUpperCase() : b);
        html += `<tr><td class="dn">${nm}</td>`;
        for (let i = 15; i >= 0; i--) {
          const n = b + i;
          const name = d.type + (hex ? n.toString(16).toUpperCase() : n);
          const v = plc.getBit(name);
          html += `<td class="bit ${v ? 'b1' : 'b0'}" data-d="${name}" title="${name} ${ed.prog.comments?.[name] || ''}（Shift+クリックで反転）">${v}</td>`;
        }
        html += '</tr>';
      }
    }
    if (table._h !== html) { table.innerHTML = html; table._h = html; }
    requestAnimationFrame(render);
  };
  table.addEventListener('click', (e) => {
    const td = e.target.closest('td.bit');
    if (td && e.shiftKey) ed.toggleDevice(td.dataset.d);
  });
  inp.addEventListener('keydown', (e) => { e.stopPropagation(); });
  const body = h('div', {},
    h('div', { class: 'form-row' }, h('label', {}, '先頭デバイス'), inp, fmt, h('button', { class: 'btn small', onclick: () => openCurChange(ed, inp.value) }, '現在値変更')),
    h('div', { class: 'note' }, 'ビットデバイスは「1=ON」。Shift+クリックでON/OFF反転（現在値変更）'),
    table);
  w = win('デバイス/バッファメモリ一括モニタ', body, { width: 640, x: 80, y: 120 });
  render();
}

export function openCurChange(ed, dev = '') {
  const inp = h('input', { value: dev, class: 'dev-in' });
  const val = h('input', { value: '0', class: 'dev-in', style: { width: '80px' } });
  const cur = h('span', { class: 'cur-val' });
  const upd = () => {
    if (!document.body.contains(cur)) return;
    const d = parseDev(inp.value);
    cur.textContent = d ? (['D', 'SD', 'T', 'C'].includes(d.type) ? `現在値: ${ed.online.plc.getWord(d)}${['T', 'C'].includes(d.type) ? '（接点 ' + (ed.online.plc.getBit(d) ? 'ON' : 'OFF') + '）' : ''}` : `現在: ${ed.online.plc.getBit(d) ? 'ON' : 'OFF'}`) : '';
    requestAnimationFrame(upd);
  };
  const act = (fn) => () => {
    const d = parseDev(inp.value);
    if (!d) { toast('デバイスが正しくありません', 'err'); return; }
    if (!ed.online.conn.tested) { toast('PLCと接続されていません', 'err'); return; }
    fn(d);
  };
  [inp, val].forEach((x) => x.addEventListener('keydown', (e) => e.stopPropagation()));
  const body = h('div', {},
    h('div', { class: 'form-row' }, h('label', {}, 'デバイス'), inp, cur),
    h('div', { class: 'btn-row left' },
      h('button', { class: 'btn', onclick: act((d) => ed.setDevice(d.name, 1)) }, 'ON'),
      h('button', { class: 'btn', onclick: act((d) => ed.setDevice(d.name, 0)) }, 'OFF'),
      h('button', { class: 'btn', onclick: act((d) => ed.toggleDevice(d.name)) }, 'ON/OFF反転')),
    h('div', { class: 'form-row' }, h('label', {}, 'ワード値'), val,
      h('button', { class: 'btn', onclick: act((d) => { if (!['D', 'SD', 'T', 'C'].includes(d.type)) { toast('ワードデバイス（D, T, C）を指定してください', 'warn'); return; } ed.setDevice(d.name, parseInt(val.value, 10) || 0, true); }) }, '設定')),
    h('div', { class: 'note' }, '⚠ 実機での現在値変更は、設備を予期せず動かす危険があります。必ず周囲の安全を確認し、テスト後は元に戻しましょう。'));
  win('現在値変更', body, { width: 460, x: 140, y: 160 });
  upd();
}

function findUses(ed, dev) {
  const d = parseDev(dev);
  if (!d) return [];
  const out = [];
  const steps = rungStartSteps(ed.prog);
  let rungStart = 0;
  ed.prog.rows.forEach((row, r) => {
    if (steps.has(r)) rungStart = steps.get(r);
    row.cells.forEach((cell, c) => {
      if (!cell) return;
      const ops = [cell.d, cell.a, cell.b, cell.k, ...(cell.ops || [])].filter(Boolean).map((x) => parseDev(x)?.name);
      if (ops.includes(d.name)) {
        const kind = { NO: 'a接点', NC: 'b接点', P: '立上り', F: '立下り', CMP: '比較', OUT: 'コイル', SET: 'SET', RST: 'RST', PLS: 'PLS', PLF: 'PLF', FN: cell.name }[cell.t];
        out.push({ r, c, kind, step: rungStart });
      }
    });
  });
  return out;
}

export function openSearch(ed) {
  const inp = h('input', { class: 'dev-in', placeholder: '例: Y21' });
  const res = h('div', { class: 'search-res' });
  let hits = [], idx = -1;
  const go = () => {
    const d = parseDev(inp.value);
    if (!d) { res.textContent = 'デバイスが正しくありません'; return; }
    if (!hits.length || hits.dev !== d.name) { hits = findUses(ed, d.name); hits.dev = d.name; idx = -1; ed.emit('search:' + d.name); }
    if (!hits.length) { res.textContent = `${d.name} は見つかりませんでした`; return; }
    idx = (idx + 1) % hits.length;
    const x = hits[idx];
    ed.cur = { r: x.r, c: x.c }; ed.scrollToCursor();
    res.textContent = `${idx + 1}/${hits.length} 件目：${x.r + 1}行目（ステップ${x.step}）の ${x.kind}`;
  };
  inp.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') go(); });
  const body = h('div', {}, h('div', { class: 'form-row' }, h('label', {}, '検索デバイス'), inp, h('button', { class: 'btn primary', onclick: go }, '次を検索')), res,
    h('div', { class: 'note' }, 'コツ：動かない出力があれば、まずその出力の「コイル」を探し、ONする条件（左側の接点）を順にモニタで確認します。'));
  win('デバイス検索', body, { width: 440, x: 160, y: 140 });
  setTimeout(() => inp.focus(), 0);
}

export function openCrossRef(ed) {
  const inp = h('input', { class: 'dev-in', placeholder: '例: M0' });
  const tbl = h('table', { class: 'tbl' });
  const go = () => {
    const d = parseDev(inp.value);
    if (!d) return;
    ed.emit('search:' + d.name);
    const hits = findUses(ed, d.name);
    tbl.innerHTML = '<tr><th>デバイス</th><th>使われ方</th><th>行</th><th>ステップ</th></tr>' + hits.map((x) => `<tr data-r="${x.r}" data-c="${x.c}" class="click"><td>${d.name}</td><td>${x.kind}</td><td>${x.r + 1}</td><td>${x.step}</td></tr>`).join('') + (hits.length ? '' : '<tr><td colspan=4>使用箇所なし</td></tr>');
  };
  tbl.addEventListener('click', (e) => { const tr = e.target.closest('tr.click'); if (tr) { ed.cur = { r: +tr.dataset.r, c: +tr.dataset.c }; ed.scrollToCursor(); } });
  inp.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') go(); });
  win('クロスリファレンス', h('div', {}, h('div', { class: 'form-row' }, h('label', {}, 'デバイス'), inp, h('button', { class: 'btn primary', onclick: go }, '検索')), tbl), { width: 440, x: 180, y: 150 });
}

export function openComments(ed) {
  const devs = [];
  for (let i = 0; i < 16; i++) devs.push('X' + i.toString(16).toUpperCase());
  for (let i = 0; i < 16; i++) devs.push('Y' + (0x20 + i).toString(16).toUpperCase());
  for (let i = 0; i < 20; i++) devs.push('M' + i);
  for (let i = 0; i < 10; i++) devs.push('T' + i);
  for (let i = 0; i < 5; i++) devs.push('C' + i);
  for (let i = 0; i < 10; i++) devs.push('D' + i);
  const used = new Set();
  ed.prog.rows.forEach((r) => r.cells.forEach((c) => c && [c.d, c.a, c.b, ...(c.ops || [])].forEach((x) => { const d = parseDev(x); if (d) used.add(d.name); })));
  for (const u of used) if (!devs.includes(u)) devs.push(u);
  const tbl = h('table', { class: 'tbl cmt-tbl' }, h('tr', {}, h('th', {}, 'デバイス'), h('th', {}, 'コメント'), h('th', {}, '使用')));
  for (const d of devs) {
    const inp = h('input', { value: ed.prog.comments?.[d] || '' });
    inp.addEventListener('keydown', (e) => e.stopPropagation());
    inp.onchange = () => { ed.prog.comments = ed.prog.comments || {}; if (inp.value) ed.prog.comments[d] = inp.value; else delete ed.prog.comments[d]; ed.save(); ed.emit('comment'); };
    tbl.appendChild(h('tr', {}, h('td', { class: 'dn' }, d), h('td', {}, inp), h('td', {}, used.has(d) ? '●' : '')));
  }
  win('デバイスコメント', h('div', { class: 'scroll-400' }, h('p', { class: 'note' }, 'コメントは「後から見た人が分かる」ための最重要ドキュメントです。'), tbl), { width: 460, x: 100, y: 90 });
}

export { findUses };
