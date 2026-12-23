// GX Works風ラダーエディタ
import { h, toast, win, confirmBox, store } from '../ui.js';
import { PLC, COLS, OUTCOL, emptyRow, newProgram, cloneProgram, validate, countSteps, rungStartSteps, findRungs, parseDev, programsEqual, isOutputCell } from '../plc/plc.js';
import { parseInstr, cellText, INSTR_LIST, P_OK } from '../plc/instr.js';
import { FN_DEFS } from '../plc/plc.js';
import { Machine, SimpleWiring, DEFAULT_COMMENTS } from '../sim/machine.js';
import { MachineView } from '../sim/machineView.js';
import { OnlineState, PlcUnitView, openConnDialog, writeToPLC, readFromPLC, verifyWithPLC, remoteOp, onlineChange, backupPLC, restorePLC, openDiag } from './online.js';
import { icon } from './icons.js';
import { Trace, openTrace } from './trace.js';
import { openDevMon, openCurChange, openSearch, openComments, openCrossRef } from './tools.js';

const CW0 = 84, RH = 58, GUT = 54, TOP = 6;

export class LadderEditor {
  constructor(container, opts = {}) {
    this.opts = opts;
    this.saveKey = opts.saveKey || 'editor.free';
    this.prog = store.get(this.saveKey, null) || newProgram(16);
    if (!this.prog.comments || !Object.keys(this.prog.comments).length) this.prog.comments = { ...DEFAULT_COMMENTS, ...(this.prog.comments || {}) };
    this.cur = { r: 0, c: 0 };
    this.CW = CW0;
    this.mode = 'write';
    this.showComments = true;
    this.undo = []; this.redo = [];
    this.errors = [];
    this.marks = new Set();     // 照合不一致などの強調行
    this.events = new Set();
    this.listeners = [];

    this.hist = []; this.devMem = null; this.trace = new Trace();
    this.machine = new Machine();
    this.wiring = new SimpleWiring(this.machine);
    this.online = new OnlineState(opts.onlineInit);

    this.build(container);
    this.loop = this.loop.bind(this);
    this.last = performance.now();
    this.acc = 0;
    this.raf = requestAnimationFrame(this.loop);
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    this.destroyed = true;
    document.querySelectorAll('.win, .modal-bg').forEach((w) => w.remove());
    document.removeEventListener('keydown', this._onDocKey);
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('mouseup', this._onUp);
    document.querySelectorAll('.in-box').forEach((b) => b.remove());
  }

  emit(ev) {
    if (/^(write|read|remoteRun|remoteStop|remoteReset|onlineChange|cpuReplace|restore|switch:.*)$/.test(ev)) this.hist.push({ t: new Date().toLocaleTimeString('ja-JP'), ev });
    this.events.add(ev); this.listeners.forEach((f) => f(ev)); }

  // ---------- 画面構築 ----------
  build(container) {
    const root = h('div', { class: 'ed-root' });
    this.root = root;
    container.appendChild(root);

    root.appendChild(this.buildMenu());
    root.appendChild(this.buildToolbar());

    const main = h('div', { class: 'ed-main' });
    root.appendChild(main);
    this.lessonPane = h('div', { class: 'ed-lesson hidden' });
    main.appendChild(this.lessonPane);

    this.nav = this.buildNav();
    main.appendChild(this.nav);
    const side = h('div', { class: 'ed-side' });
    const center = h('div', { class: 'ed-center' });
    this.tabTitle = h('div', { class: 'ed-tab' });
    const tgL = h('button', { class: 'pane-tg', title: 'レッスン欄の表示/非表示' }, '◧ レッスン');
    const tgR = h('button', { class: 'pane-tg', title: '装置・PLC欄の表示/非表示' }, '装置・PLC ◨');
    tgL.onclick = () => { this.lessonPane.classList.toggle('collapsed'); };
    tgR.onclick = () => { side.classList.toggle('collapsed'); };
    center.appendChild(h('div', { class: 'ed-tabs' }, tgL, this.tabTitle, h('span', { style: { flex: 1 } }), tgR));
    this.wrap = h('div', { class: 'ed-canvas-wrap', tabIndex: 0 });
    this.canvas = h('canvas', { class: 'ed-canvas' });
    this.wrap.appendChild(this.canvas);
    center.appendChild(this.wrap);
    main.appendChild(center);

    main.appendChild(side);
    this.plcView = new PlcUnitView(side, this);
    this.machineView = new MachineView(side, this.machine, this.wiring, () => this.lastInputs || {});

    this.status = h('div', { class: 'ed-status' });
    root.appendChild(this.status);

    this.wrap.addEventListener('keydown', (e) => this.onKey(e));
    // ダイアログを閉じた直後など、フォーカスがどこにもないときもショートカットを効かせる
    this._onDocKey = (e) => {
      const a = document.activeElement;
      if ((a && a !== document.body && a.tagName !== 'BUTTON') || document.querySelector('.win.modal, .modal-bg, .in-box')) return;
      if (a && a.tagName === 'BUTTON' && !/^F\d+$/.test(e.key)) return;
      this.wrap.focus(); this.onKey(e);
    };
    document.addEventListener('keydown', this._onDocKey);
    this.canvas.addEventListener('mousedown', (e) => this.onMouse(e));
    this.canvas.addEventListener('mousemove', (e) => this.onMouseMove(e));
    this._onUp = () => { this.dragging = false; };
    window.addEventListener('mouseup', this._onUp);
    this.canvas.addEventListener('dblclick', (e) => this.onDbl(e));
    this._onResize = () => this.machineView.resize();
    window.addEventListener('resize', this._onResize);
    setTimeout(() => this.wrap.focus(), 50);
  }

  buildMenu() {
    const menus = [
      ['プロジェクト', [
        ['新規作成', () => this.newProject()], '-',
        ['ファイルに保存（エクスポート）', () => this.exportFile()],
        ['ファイルから開く（インポート）', () => this.importFile()],
      ]],
      ['編集', [
        ['元に戻す  Ctrl+Z', () => this.doUndo()],
        ['やり直し  Ctrl+Y', () => this.doRedo()], '-',
        ['行挿入  Shift+Insert', () => this.insertRow()],
        ['行削除  Shift+Delete', () => this.deleteRow()], '-',
        ['罫線入力モード（マウスでなぞる）  F10', () => this.setLineMode('draw')],
        ['罫線削除モード（マウスでなぞる）  Alt+F9', () => this.setLineMode('erase')], '-',
        ['書込モード  F2', () => this.setMode('write')],
        ['読出モード  Shift+F2', () => this.setMode('read')],
      ]],
      ['検索/置換', [
        ['デバイス検索  Ctrl+F', () => openSearch(this)],
        ['クロスリファレンス', () => openCrossRef(this)],
      ]],
      ['変換', [
        ['変換  F4', () => this.convert()],
        ['変換＋RUN中書込  Shift+Alt+F4', () => onlineChange(this)],
      ]],
      ['表示', [
        ['コメント表示 切替  Ctrl+F5', () => { this.showComments = !this.showComments; }],
        ['デバイスコメント編集', () => openComments(this)], '-',
        ['ナビゲーションウィンドウ', () => this.toggleNav()],
      ]],
      ['オンライン', [
        ['接続先指定...', () => openConnDialog(this), 'conn'], '-',
        ['PLC読出...', () => readFromPLC(this), 'read'],
        ['PLC書込...', () => writeToPLC(this), 'write'],
        ['PLC照合...', () => verifyWithPLC(this), 'verify'],
        ['リモート操作（RUN/STOP）...', () => remoteOp(this), 'cpu'], '-',
        ['PLCバックアップ（デバイスメモリ含む一括読出）...', () => backupPLC(this), 'backup'],
        ['PLCリストア（バックアップから書き戻し）...', () => restorePLC(this), 'restore'], '-',
        ['モニタ開始  F3', () => this.startMonitor(), 'mon'],
        ['モニタ停止  Ctrl+F3', () => this.setMode('write'), 'monstop'],
        ['デバイス一括モニタ', () => openDevMon(this), 'devmon'],
      ]],
      ['デバッグ', [
        ['現在値変更...', () => openCurChange(this), 'curchg'],
        ['波形モニタ（サンプリングトレース）...', () => openTrace(this), 'wave'],
      ]],
      ['診断', [['PLC診断...', () => openDiag(this), 'diag']]],
      ['ヘルプ', [
        ['命令一覧（使える命令と書き方）', () => openInstrList(this), 'help'],
        ['キー操作一覧', () => openKeyHelp()],
      ]],
    ];
    const bar = h('div', { class: 'ed-menubar' });
    for (const [name, items] of menus) {
      const dd = h('div', { class: 'dd' });
      for (const it of items) {
        if (it === '-') { dd.appendChild(h('div', { class: 'dd-sep' })); continue; }
        const [label, fn, ic] = it, [l, k] = label.split('  ');
        dd.appendChild(h('div', { class: 'dd-item', onclick: () => { closeAll(); fn(); } }, h('span', { class: 'dd-ic' }, ic ? icon(ic, 17) : ''), h('span', { class: 'dd-l' }, l), h('span', { class: 'dd-k' }, k || '')));
      }
      const m = h('div', { class: 'menu' }, h('span', {}, name), dd);
      m.addEventListener('click', (e) => { if (e.target.closest('.dd')) return; const open = m.classList.contains('open'); closeAll(); if (!open) m.classList.add('open'); });
      m.addEventListener('mouseenter', () => { if (bar.querySelector('.menu.open')) { closeAll(); m.classList.add('open'); } });
      bar.appendChild(m);
    }
    const closeAll = () => bar.querySelectorAll('.menu.open').forEach((x) => x.classList.remove('open'));
    document.addEventListener('click', (e) => { if (!bar.contains(e.target)) closeAll(); });
    return bar;
  }

  buildToolbar() {
    const tb = h('div', { class: 'ed-toolbar' });
    const btn = (sym, key, title, fn, cls = '') => {
      const b = h('button', { class: 'tb ' + cls, title: `${title}  [${key}]` }, h('span', { class: 'sym', html: sym }), h('span', { class: 'key' }, key));
      b.onclick = () => { fn(); this.wrap.focus(); };
      return b;
    };
    const ib = (ic, label, key, title, fn, cls = '') => {
      const b = h('button', { class: 'tb ib ' + cls, title: key ? `${title}  [${key}]` : title }, icon(ic), h('span', { class: 'key' }, label));
      b.onclick = () => { fn(); if (!document.querySelector('.win')) this.wrap.focus(); };
      return b;
    };
    const sep = () => h('span', { class: 'tb-sep' });
    this.monStat = h('div', { class: 'mon-stat', title: 'モニタ状態（クリックでPLC診断）', onclick: () => openDiag(this) });
    tb.append(
      h('div', { class: 'tb-row' },
        ib('undo', '戻す', 'Ctrl+Z', '元に戻す', () => this.doUndo()), ib('redo', 'やり直し', 'Ctrl+Y', 'やり直し', () => this.doRedo()), ib('find', '検索', 'Ctrl+F', 'デバイス検索', () => openSearch(this)), sep(),
        ib('conn', '接続先', '', '接続先指定', () => openConnDialog(this)),
        ib('write', 'PLC書込', '', 'PLC書込（GX Works3では「シーケンサへの書込み」）', () => writeToPLC(this)),
        ib('read', 'PLC読出', '', 'PLC読出（GX Works3では「シーケンサからの読出し」）', () => readFromPLC(this)),
        ib('verify', '照合', '', 'PLCとの照合', () => verifyWithPLC(this)), sep(),
        ib('edit', '書込ﾓｰﾄﾞ', 'F2', '書込モード（編集）', () => this.setMode('write'), 'mode-w'),
        ib('mon', 'モニタ', 'F3', 'モニタ開始', () => this.startMonitor(), 'mode-m'),
        ib('monstop', '停止', 'Ctrl+F3', 'モニタ停止', () => this.setMode('write')), sep(),
        ib('devmon', '一括ﾓﾆﾀ', '', 'デバイス一括モニタ', () => openDevMon(this)),
        ib('curchg', '現在値', '', '現在値変更', () => openCurChange(this)),
        ib('wave', '波形', '', '波形モニタ（サンプリングトレース）', () => openTrace(this)),
        ib('diag', '診断', '', 'PLC診断', () => openDiag(this)), sep(),
        ib('backup', 'ﾊﾞｯｸｱｯﾌﾟ', '', 'PLCバックアップ（プログラム＋コメント＋デバイスメモリ）', () => backupPLC(this)),
        ib('restore', 'ﾘｽﾄｱ', '', 'PLCリストア（バックアップから書き戻し）', () => restorePLC(this)),
        this.monStat),
      h('div', { class: 'tb-row' },
        ib('convert', 'F4', 'F4', '変換', () => this.convert(), 'conv'), sep(),
        btn('┤&nbsp;├', 'F5', 'a接点', () => this.openInput('LD')),
        btn('└┤&nbsp;├┘', 'sF5', '並列a接点', () => this.openInput('OR')),
        btn('┤/├', 'F6', 'b接点', () => this.openInput('LDI')),
        btn('└┤/├┘', 'sF6', '並列b接点', () => this.openInput('ORI')),
        btn('─( )', 'F7', 'コイル', () => this.openInput('OUT')),
        btn('─[ ]', 'F8', '応用命令', () => this.openInput('SET')),
        btn('┤↑├', 'sF7', '立上りパルス', () => this.openInput('LDP')),
        btn('┤↓├', 'sF8', '立下りパルス', () => this.openInput('LDF')), sep(),
        btn('──', 'F9', '横線入力', () => this.placeH()),
        btn('│', 'sF9', '縦線入力', () => this.toggleV(true)),
        btn('<s>──</s>', 'cF9', '横線削除', () => this.delH()),
        btn('<s>&nbsp;│&nbsp;</s>', 'cF10', '縦線削除', () => this.toggleV(false)),
        btn('✏┼', 'F10', '罫線入力モード：マウスでなぞって線を引く（Ctrl+矢印でも引けます）', () => this.setLineMode('draw')),
        btn('⌫┼', 'aF9', '罫線削除モード：マウスでなぞって線を消す（Ctrl+Shift+矢印でも消せます）', () => this.setLineMode('erase')), sep(),
        ib('help', '命令', '', '命令一覧', () => openInstrList(this)), ib('cmt', 'ｺﾒﾝﾄ', '', 'デバイスコメント編集', () => openComments(this))),
    );
    return tb;
  }

  // ---------- ナビゲーションウィンドウ（プロジェクトツリー） ----------
  buildNav() {
    const root = h('div', { class: 'gx-nav' });
    const body = h('div', { class: 'gn-body' });
    let view = 'prj';
    const node = (lv, ic, label, fn, title) => h('div', { class: 'gn-n' + (fn ? ' act' : ''), style: { paddingLeft: 6 + lv * 14 + 'px' }, title: title || (fn ? 'ダブルクリックで開く' : ''), ondblclick: fn }, icon(ic, 17), h('span', {}, label));
    this.renderNav = () => {
      body.innerHTML = '';
      const o = this.online;
      if (view === 'prj') body.append(...[
        node(0, 'folder', 'CONV01'),
        node(1, 'param', 'パラメータ', () => toast('この教材では、I/O割付とIPアドレスは設定済みです（I/O：X0〜XF 入力16点、Y20〜Y2F 出力16点／IP：192.168.3.39）', 'info', 6000)),
        node(1, 'cmt', 'グローバルデバイスコメント', () => openComments(this)),
        node(1, 'folder', 'プログラム部品'),
        node(2, 'folder', 'プログラム'),
        node(3, 'prg', 'MAIN' + (this.hasDirty() ? '（未変換）' : ''), () => this.wrap.focus()),
        node(1, 'mem', 'デバイスメモリ'),
        this.devMem ? node(2, 'mem', 'MAIN（読出済み）') : node(2, 'none', '（なし：PLC読出で取得）', () => readFromPLC(this)),
      ]);
      else body.append(node(0, 'folder', '現在の接続先'), node(1, 'conn', 'Connection1', () => openConnDialog(this)), h('div', { class: 'gn-info' }, o.conn.tested ? `✔ ${o.conn.iface === 'USB' ? 'USB' : 'Ethernet ' + o.conn.plcIp}・通信確認済み` : '未確認：ダブルクリックして通信テスト'));
    };
    const vb = (k, l) => { const b = h('button', { class: 'gn-v' + (k === view ? ' on' : ''), onclick: () => { view = k; root.querySelectorAll('.gn-v').forEach((x) => x.classList.toggle('on', x === b)); this.renderNav(); } }, l); return b; };
    this.toggleNav = (on = root.classList.contains('min')) => { root.classList.toggle('min', !on); };
    root.append(h('button', { class: 'gn-strip', title: 'ナビゲーションを開く', onclick: () => this.toggleNav(true) }, 'ナビゲーション'),
      h('div', { class: 'gn-in' }, h('div', { class: 'gn-h' }, h('span', {}, 'ナビゲーション'), h('button', { title: 'たたむ', onclick: () => this.toggleNav(false) }, '✕')), body, vb('prj', '📁 プロジェクト'), vb('con', '🔌 接続先')));
    this.toggleNav(!!this.opts.navOpen || window.innerWidth >= 1680);
    this.renderNav();
    return root;
  }

  // ---------- 状態操作 ----------
  snapshot() { this.undo.push(JSON.stringify(this.prog)); if (this.undo.length > 100) this.undo.shift(); this.redo = []; }
  doUndo() { if (!this.undo.length) return; this.redo.push(JSON.stringify(this.prog)); this.prog = JSON.parse(this.undo.pop()); this.save(); }
  doRedo() { if (!this.redo.length) return; this.undo.push(JSON.stringify(this.prog)); this.prog = JSON.parse(this.redo.pop()); this.save(); }
  save() { store.set(this.saveKey, this.prog); }

  loadProgram(p, { keepUndo = false } = {}) {
    if (!keepUndo) { this.undo = []; this.redo = []; }
    this.prog = cloneProgram(p);
    if (!this.prog.comments) this.prog.comments = {};
    this.errors = []; this.marks.clear();
    this.cur = { r: 0, c: 0 };
    this.save();
  }

  ensureRows(n) { while (this.prog.rows.length < n) this.prog.rows.push(emptyRow()); }
  dirty(r) { if (this.prog.rows[r]) this.prog.rows[r].dirty = true; this.errors = []; this.marks.clear(); }
  hasDirty() { return this.prog.rows.some((r) => r.dirty); }

  setMode(m) {
    this.mode = m;
    if (m !== 'monitor') this.monitorOn = false;
  }

  requireWrite() {
    if (this.mode !== 'write') { toast(this.mode === 'monitor' ? 'モニタ中は編集できません。<b>F2</b>で書込モードに戻してください' : '読出モードです。<b>F2</b>で書込モードにしてください', 'warn'); return false; }
    return true;
  }

  // ---------- 編集 ----------
  // 現在のセルを、命令の種類＋デバイスに分けて入力欄に出す（記号を切り替えて上書きできるように）
  editCell(forceMn) {
    const cell = this.prog.rows[this.cur.r]?.cells[this.cur.c];
    const CONTACT = { NO: 'LD', NC: 'LDI', P: 'LDP', F: 'LDF' };
    if (!cell || cell.t === 'H') return this.openInput(forceMn || (this.cur.c === OUTCOL ? 'OUT' : 'LD'));
    if (CONTACT[cell.t]) return this.openInput(forceMn || CONTACT[cell.t], cell.d);
    if (cell.t === 'OUT') return this.openInput('OUT', cell.d + (cell.k ? ' ' + cell.k : ''));
    return this.openInput('SET', cellText(cell));
  }

  openInput(defMn, initial = '') {
    if (!this.requireWrite()) return;
    document.querySelectorAll('.in-box').forEach((b) => b.remove());
    // F5/F6等を既存の接点の上で押したら、デバイスを残して記号だけ変える（GX Works と同じ）
    const here = this.prog.rows[this.cur.r]?.cells[this.cur.c];
    if (!initial && here && ['NO', 'NC', 'P', 'F'].includes(here.t) && ['LD', 'LDI', 'OR', 'ORI', 'LDP', 'LDF'].includes(defMn)) initial = here.d;
    const { r, c } = this.cur;
    const rect = this.canvas.getBoundingClientRect();
    const x = rect.left + GUT + c * this.CW;
    const y = rect.top + TOP + (r + 1) * RH - this.wrap.scrollTop;
    const sel = h('select', { class: 'in-sym' },
      ...[['LD', '┤ ├  a接点'], ['LDI', '┤/├  b接点'], ['OR', '┤ ├  並列a'], ['ORI', '┤/├  並列b'], ['LDP', '┤↑├ 立上り'], ['LDF', '┤↓├ 立下り'], ['OUT', '( )  コイル'], ['SET', '[ ]  応用命令']]
        .map(([v, l]) => h('option', { value: v, selected: v === defMn || (defMn === 'RST' && v === 'SET') }, l)));
    const inp = h('input', { class: 'in-text', value: initial, spellcheck: false, autocomplete: 'off', placeholder: '例: X0 ／ LDI X1 ／ MOV K10 D0' });
    const msg = h('div', { class: 'in-msg' });
    const hint = h('div', { class: 'in-hint' });
    const list = h('div', { class: 'in-sug hidden' });
    const ok = h('button', { class: 'btn primary small' }, 'OK');
    const cancel = h('button', { class: 'btn small' }, 'キャンセル');
    const hb = h('button', { class: 'btn small', title: '命令一覧' }, '📖');
    const box = h('div', { class: 'in-box' }, h('div', { class: 'in-title' }, '回路入力', h('span', { class: 'note' }, '　↑↓で候補を選び Tab で確定／Enter で入力')), h('div', { class: 'in-row' }, sel, h('div', { class: 'in-wrapinp' }, inp, list), ok, cancel, hb), hint, msg);
    document.body.appendChild(box);
    box.style.left = Math.min(window.innerWidth - 560, Math.max(4, x)) + 'px';
    box.style.top = Math.min(window.innerHeight - 260, y + 4) + 'px';
    const close = () => { box.remove(); this.wrap.focus(); };
    const apply = () => {
      const res = parseInstr(inp.value, sel.value);
      if (!res.ok) { msg.textContent = res.err; inp.focus(); return; }
      close();
      this.place(res);
    };
    // ---- インテリセンス（入力補完） ----
    const devs = this.knownDevices();
    let items = [], hi = -1;
    const firstWord = (t) => (t.trim().split(/\s+/)[0] || '').toUpperCase();
    const isMn = (w) => MN_INDEX.has(w) || FN_DEFS[w] !== undefined;
    const suggest = () => {
      const v = inp.value.toUpperCase();
      const toks = v.split(/\s+/).filter(Boolean);
      const endSp = /\s$/.test(v);
      const cur = endSp ? '' : (toks[toks.length - 1] || '');
      const idx = endSp ? toks.length : Math.max(0, toks.length - 1);
      const mn = toks.length && isMn(toks[0]) && (idx > 0) ? toks[0] : null;
      items = [];
      if (idx === 0 && cur) {
        for (const m of MN_ALL) if (m.mn.startsWith(cur)) items.push({ v: m.mn, label: m.mn, sub: m.desc, mn: true });
      }
      if (cur && /^[A-Z]/.test(cur)) {
        for (const d of devs) if (d.name.startsWith(cur) && d.name !== cur) items.push({ v: d.name, label: d.name, sub: d.comment || '' });
      }
      items = items.slice(0, 10);
      hi = -1;
      list.innerHTML = '';
      items.forEach((it, i) => {
        const row = h('div', { class: 'sug' + (it.mn ? ' mn' : '') }, h('b', {}, it.label), h('span', {}, it.sub));
        row.onmousedown = (e) => { e.preventDefault(); hi = i; accept(); };
        list.appendChild(row);
      });
      list.classList.toggle('hidden', !items.length);
      const m = MN_ALL.find((x) => x.mn === (mn || firstWord(v)));
      if (m && (mn || isMn(firstWord(v)))) hint.innerHTML = `<b>${m.form}</b>　${m.desc}`;
      else hint.innerHTML = `記号「${sel.options[sel.selectedIndex].text.trim()}」で入力します。デバイスだけ（例: X0）でOK`;
    };
    const mark = () => [...list.children].forEach((el, i) => el.classList.toggle('on', i === hi));
    const accept = () => {
      const it = items[hi >= 0 ? hi : 0];
      if (!it) return;
      const v = inp.value;
      const m = v.match(/^(.*?)(\S*)$/);
      inp.value = m[1] + it.v + (it.mn ? ' ' : '');
      inp.focus(); suggest();
    };
    sel.onchange = () => {
      // 記号を切り替えたら、文字の命令語は消してデバイスだけ残す（＝記号を上書き）
      const w = firstWord(inp.value);
      if (w && isMn(w)) inp.value = inp.value.trim().split(/\s+/).slice(1).join(' ');
      suggest(); inp.focus();
    };
    ok.onclick = apply; cancel.onclick = close; hb.onclick = () => openInstrList(this);
    inp.addEventListener('input', suggest);
    inp.addEventListener('keydown', (e) => {
      const open = !list.classList.contains('hidden') && items.length;
      if (e.key === 'ArrowDown' && open) { e.preventDefault(); hi = (hi + 1) % items.length; mark(); }
      else if (e.key === 'ArrowUp' && open) { e.preventDefault(); hi = (hi - 1 + items.length) % items.length; mark(); }
      else if (e.key === 'Tab') { e.preventDefault(); if (open) accept(); }
      else if (e.key === 'Enter') { e.preventDefault(); if (open && hi >= 0) accept(); else apply(); }
      else if (e.key === 'Escape') { e.preventDefault(); if (open && hi >= 0) { list.classList.add('hidden'); hi = -1; } else close(); }
      e.stopPropagation();
    });
    suggest(); list.classList.add('hidden');
    inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length);
  }

  knownDevices() {
    const m = new Map();
    const com = this.prog.comments || {};
    const add = (n) => { if (n && /^[A-Z]+\d+$/.test(n) && !/^K/.test(n) && !m.has(n)) m.set(n, { name: n, comment: com[n] || '' }); };
    for (const n of Object.keys(com)) add(n);
    for (const row of this.prog.rows) for (const c of row.cells) if (c) { add(c.d); add(c.a); add(c.b); (c.ops || []).forEach(add); }
    const order = (n) => ['X', 'Y', 'M', 'T', 'C', 'D'].indexOf(n.replace(/\d+$/, ''));
    return [...m.values()].sort((a, b) => (order(a.name) - order(b.name)) || (parseInt(a.name.replace(/^\D+/, '')) - parseInt(b.name.replace(/^\D+/, ''))));
  }

  // ---------- 罫線（Ctrl+矢印・マウスでなぞる） ----------
  setLineMode(mode) {
    if (mode && !this.requireWrite()) return;
    this.lineMode = this.lineMode === mode ? null : mode;
    this.canvas.style.cursor = this.lineMode ? 'crosshair' : '';
    if (this.lineMode) toast(this.lineMode === 'draw' ? '罫線入力モード：マウスでドラッグしてなぞると線を引きます（Esc で終了）' : '罫線削除モード：なぞった線を消します（Esc で終了）', 'ok');
    this.wrap.focus();
  }
  lineStep(dir, erase) {
    if (!this.requireWrite()) return false;
    const rows = this.prog.rows;
    const now = Date.now();
    if (!this._lineT || now - this._lineT > 1000) this.snapshot();
    this._lineT = now;
    let { r, c } = this.cur;
    this.ensureRows(r + 3);
    const setH = (rr, cc) => {
      if (cc >= OUTCOL) return;
      const cell = rows[rr].cells[cc];
      if (erase) { if (cell && cell.t === 'H') { rows[rr].cells[cc] = null; this.dirty(rr); } }
      else if (!cell) { rows[rr].cells[cc] = { t: 'H' }; this.dirty(rr); }
    };
    if (dir === 'R') { if (c >= OUTCOL) return false; setH(r, c); c++; }
    else if (dir === 'L') { if (c === 0) return false; c--; setH(r, c); }
    else if (dir === 'D') {
      if (c === 0) { toast('左端の母線には縦線は不要です。1列右で引いてください', 'warn'); return false; }
      rows[r].v[c] = !erase; this.dirty(r); this.dirty(r + 1); r++;
    } else if (dir === 'U') {
      if (r === 0 || c === 0) return false;
      r--; rows[r].v[c] = !erase; this.dirty(r); this.dirty(r + 1);
    }
    this.cur = { r, c };
    this.ensureRows(r + 3);
    this.save(); this.scrollToCursor();
    return true;
  }
  onMouseMove(e) {
    if (!this.lineMode || !this.dragging) return;
    const p = this.cellAt(e);
    let guard = 0;
    while ((p.r !== this.cur.r || p.c !== this.cur.c) && guard++ < 40) {
      const dir = p.c !== this.cur.c ? (p.c > this.cur.c ? 'R' : 'L') : (p.r > this.cur.r ? 'D' : 'U');
      const before = { ...this.cur };
      this.lineStep(dir, this.lineMode === 'erase');
      if (before.r === this.cur.r && before.c === this.cur.c) break;
    }
  }

  place(res) {
    if (!this.requireWrite()) return;
    const { r, c } = this.cur;
    this.ensureRows(r + 3);
    const rows = this.prog.rows;
    if (res.place === 'out') {
      this.snapshot();
      const row = rows[r];
      const wasEmpty = row.cells.every((x) => !x);
      row.cells[OUTCOL] = res.cell;
      // 行の最後の命令から右端までを横線でつなぐ（途中の空きを自動で埋める）
      let last = -1;
      for (let i = 0; i < OUTCOL; i++) if (row.cells[i]) last = i;
      const from = wasEmpty ? Math.min(c, OUTCOL) : Math.min(c, last + 1);
      for (let i = from; i < OUTCOL; i++) if (!row.cells[i]) row.cells[i] = { t: 'H' };
      // 並列出力の自動縦線
      if (wasEmpty && c > 0 && r > 0 && rows[r - 1].cells[c - 1] && rows[r - 1].cells[OUTCOL]) rows[r - 1].v[c] = true;
      this.dirty(r); if (r > 0) this.dirty(r - 1);
      this.cur = { r: r + 1, c: 0 };
    } else {
      if (c === OUTCOL) { toast('右端は出力（コイル）専用の列です。接点はその左に置いてください', 'warn'); return; }
      this.snapshot();
      rows[r].cells[c] = res.cell;
      if (res.place === 'parallel' && r > 0) {
        rows[r - 1].v[c + 1] = true;
        if (c > 0) rows[r - 1].v[c] = true;
        this.dirty(r - 1);
      }
      this.dirty(r);
      this.cur = { r, c: Math.min(OUTCOL, c + 1) };
    }
    this.ensureRows(this.cur.r + 3);
    this.save();
  }

  placeH() {
    if (!this.requireWrite()) return;
    const { r, c } = this.cur;
    if (c === OUTCOL) { toast('右端の列には横線を置けません', 'warn'); return; }
    this.snapshot(); this.ensureRows(r + 2);
    this.prog.rows[r].cells[c] = { t: 'H' }; this.dirty(r);
    this.cur.c = Math.min(OUTCOL, c + 1); this.save();
  }
  delH() {
    if (!this.requireWrite()) return;
    const cell = this.prog.rows[this.cur.r]?.cells[this.cur.c];
    if (cell && cell.t === 'H') { this.snapshot(); this.prog.rows[this.cur.r].cells[this.cur.c] = null; this.dirty(this.cur.r); this.save(); }
  }
  toggleV(on) {
    if (!this.requireWrite()) return;
    const { r, c } = this.cur;
    if (c === 0) { toast('左端（母線）には縦線は不要です。縦線はカーソルの<b>左側</b>に、下の行に向かって引かれます', 'warn'); return; }
    this.snapshot(); this.ensureRows(r + 2);
    this.prog.rows[r].v[c] = on; this.dirty(r); this.dirty(r + 1); this.save();
  }
  deleteCell() {
    if (!this.requireWrite()) return;
    const row = this.prog.rows[this.cur.r];
    if (!row || !row.cells[this.cur.c]) return;
    this.snapshot(); row.cells[this.cur.c] = null; this.dirty(this.cur.r); this.save();
  }
  insertRow() {
    if (!this.requireWrite()) return;
    this.snapshot();
    const r = this.cur.r; const nr = emptyRow();
    if (r > 0) nr.v = this.prog.rows[r - 1].v.slice();
    this.prog.rows.splice(r, 0, nr); nr.dirty = true; this.save();
  }
  deleteRow() {
    if (!this.requireWrite()) return;
    this.snapshot();
    this.prog.rows.splice(this.cur.r, 1); this.ensureRows(this.cur.r + 3);
    if (this.prog.rows[this.cur.r]) this.prog.rows[this.cur.r].dirty = true;
    this.save();
  }

  // ---------- 変換 ----------
  convert(silent = false) {
    const errs = validate(this.prog);
    const hard = errs.filter((e) => !e.warn);
    this.errors = errs;
    if (hard.length) {
      const e = hard[0];
      this.cur = { r: e.r, c: e.c };
      this.scrollToCursor();
      if (!silent) toast(`変換エラー（${hard.length}件）：${e.r + 1}行目 ${e.msg}`, 'err', 5000);
      return false;
    }
    // 空行を詰める（GX同様、回路は上詰め）
    const rows = this.prog.rows;
    const kept = [];
    const rungs = findRungs(rows);
    for (const { s, e } of rungs) for (let r = s; r <= e; r++) { rows[r].dirty = false; kept.push(rows[r]); }
    const oldR = this.cur.r;
    this.prog.rows = kept;
    for (let i = 0; i < 4; i++) this.prog.rows.push(emptyRow());
    this.cur = { r: Math.min(oldR, kept.length), c: 0 };
    this.emit('convert');
    if (!silent) {
      const w = errs.filter((x) => x.warn);
      toast(`変換完了（${countSteps(this.prog)}ステップ）` + (w.length ? `<br>⚠ ${w[0].msg}` : ''), w.length ? 'warn' : 'ok');
    }
    this.save();
    return true;
  }

  startMonitor() {
    const o = this.online;
    if (!o.conn.tested) { toast('PLCと接続されていません。<b>オンライン → 接続先指定</b>で通信テストを行ってください', 'err', 5000); return; }
    if (!o.connectedNow()) { toast('PLCとの通信ができません。ケーブル接続を確認してください', 'err'); return; }
    if (this.hasDirty()) { toast('未変換の回路があります。<b>F4</b>で変換してください', 'warn'); return; }
    if (!o.plcProgram || !programsEqual(o.plcProgram, this.prog)) {
      confirmBox('モニタ', 'PLCのプログラムとエディタのプログラムが一致しません。<br>このままではモニタできません。<br><br>・現場のPLCが最新なら <b>PLC読出</b><br>・エディタが最新なら <b>PLC書込</b><br>を行ってください。<br>（違いは <b>PLCとの照合</b> で確認できます）', ['照合する', '閉じる'])
        .then((i) => { if (i === 0) verifyWithPLC(this); });
      return;
    }
    this.mode = 'monitor';
    this.monitorOn = true;
    this.emit('monitor');
    toast('モニタ開始：導通している接点・ONしているコイルが<b style="color:#36f">青</b>で表示されます', 'ok');
  }

  // ---------- 入力 ----------
  cellAt(e) {
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    const c = Math.floor((x - GUT) / this.CW), r = Math.floor((y - TOP) / RH);
    return { r: Math.max(0, r), c: Math.max(0, Math.min(OUTCOL, c)) };
  }
  onMouse(e) {
    const p = this.cellAt(e);
    this.cur = p; this.ensureRows(p.r + 3);
    if (this.lineMode) { this.dragging = true; e.preventDefault(); }
    this.wrap.focus();
  }
  onDbl(e) {
    const p = this.cellAt(e);
    const cell = this.prog.rows[p.r]?.cells[p.c];
    if (this.mode === 'monitor') {
      const dev = cell && (cell.d || (cell.t === 'CMP' ? cell.a : cell.ops && cell.ops[cell.ops.length - 1]));
      if (!dev) return;
      const d = parseDev(dev);
      if (e.shiftKey && d && cell.d && !['T', 'C'].includes(d.type) && !(cell.t === 'OUT' && (d.type === 'T' || d.type === 'C'))) {
        this.toggleDevice(d.name);
      } else openCurChange(this, dev);
      return;
    }
    this.cur = p;
    this.editCell();
  }

  toggleDevice(name) {
    const plc = this.online.plc;
    const v = plc.getBit(name) ? 0 : 1;
    this.setDevice(name, v);
  }
  setDevice(name, v, isWord = false) {
    const plc = this.online.plc;
    const d = parseDev(name);
    if (!d) return;
    if (isWord) plc.setWord(d, v); else plc.setBit(d, v);
    this.emit('curChange:' + d.name);
    if (d.type === 'X' && this.lastInputs && d.name in this.lastInputs) {
      toast(`${d.name} を${v ? 'ON' : 'OFF'}しましたが、Xは入力ユニットから毎スキャン取り込まれるため、すぐ実際の入力状態に戻ります（実機と同じ）。<br>入力は操作パネルやセンサで変化させましょう。`, 'warn', 6000);
    } else if (d.type === 'Y' && this.online.running()) {
      toast(`${d.name} を変更しました。ただしラダーで ${d.name} のコイルが動いていると次のスキャンで上書きされます。<br>⚠ 実機では出力の強制変更で設備が突然動くことがあります。周囲の安全を必ず確認！`, 'warn', 6000);
    }
  }

  onKey(e) {
    const k = e.key;
    const ctrl = e.ctrlKey || e.metaKey;
    const fkeys = /^F\d+$/.test(k);
    if (fkeys || (ctrl && ['z', 'y', 'f'].includes(k.toLowerCase()))) e.preventDefault();
    const arrow = { ArrowLeft: 'L', ArrowRight: 'R', ArrowUp: 'U', ArrowDown: 'D' }[k];
    if (arrow && ctrl) { e.preventDefault(); this.lineStep(arrow, e.shiftKey); return; }
    if (k === 'Escape' && this.lineMode) { this.setLineMode(null); return; }
    if (k === 'F2') { e.shiftKey ? this.setMode('read') : this.setMode('write'); return; }
    if (k === 'F3') { ctrl ? this.setMode('write') : this.startMonitor(); return; }
    if (k === 'F4') { if (e.shiftKey && e.altKey) onlineChange(this); else this.convert(); return; }
    if (k === 'F5') { ctrl ? (this.showComments = !this.showComments) : this.openInput(e.shiftKey ? 'OR' : 'LD'); return; }
    if (k === 'F6') { this.openInput(e.shiftKey ? 'ORI' : 'LDI'); return; }
    if (k === 'F7') { this.openInput(e.shiftKey ? 'LDP' : 'OUT'); return; }
    if (k === 'F8') { this.openInput(e.shiftKey ? 'LDF' : 'SET'); return; }
    if (k === 'F9') { e.altKey ? this.setLineMode('erase') : ctrl ? this.delH() : e.shiftKey ? this.toggleV(true) : this.placeH(); return; }
    if (k === 'F10') { if (ctrl) this.toggleV(false); else this.setLineMode('draw'); return; }
    if (ctrl && k.toLowerCase() === 'z') { this.doUndo(); return; }
    if (ctrl && k.toLowerCase() === 'y') { this.doRedo(); return; }
    if (ctrl && k.toLowerCase() === 'f') { openSearch(this); return; }
    const mv = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[k];
    if (mv) {
      e.preventDefault();
      this.cur.r = Math.max(0, this.cur.r + mv[0]);
      this.cur.c = Math.max(0, Math.min(OUTCOL, this.cur.c + mv[1]));
      this.ensureRows(this.cur.r + 3);
      this.scrollToCursor();
      return;
    }
    if (k === 'Home') { this.cur.c = 0; e.preventDefault(); return; }
    if (k === 'End') { this.cur.c = OUTCOL; e.preventDefault(); return; }
    if (k === 'Insert' && e.shiftKey) { this.insertRow(); return; }
    if (k === 'Delete' && e.shiftKey) { this.deleteRow(); return; }
    if (k === 'Delete') { this.deleteCell(); return; }
    if (k === 'Enter') {
      e.preventDefault();
      const cell = this.prog.rows[this.cur.r]?.cells[this.cur.c];
      if (this.mode === 'monitor') { if (cell && cell.d) openCurChange(this, cell.d); return; }
      this.editCell();
      return;
    }
    if (!ctrl && !e.altKey && k.length === 1 && /[a-zA-Z0-9=<>+\-*\/]/.test(k) && this.mode === 'write') {
      e.preventDefault();
      this.openInput(this.cur.c === OUTCOL ? 'OUT' : 'LD', k);
    }
  }

  scrollToCursor() {
    const y = TOP + this.cur.r * RH, w = this.wrap;
    if (y < w.scrollTop) w.scrollTop = y - 10;
    else if (y + RH > w.scrollTop + w.clientHeight) w.scrollTop = y + RH - w.clientHeight + 10;
    const x = GUT + this.cur.c * this.CW;
    if (x < w.scrollLeft) w.scrollLeft = x - 10;
    else if (x + this.CW > w.scrollLeft + w.clientWidth) w.scrollLeft = x + this.CW - w.clientWidth + 10;
  }

  // ---------- プロジェクト ----------
  async newProject() {
    const i = await confirmBox('新規作成', '編集中のプログラムを消去して新規作成しますか？');
    if (i !== 0) return;
    this.snapshot();
    const p = newProgram(16); p.comments = { ...DEFAULT_COMMENTS };
    this.loadProgram(p, { keepUndo: true });
  }
  exportFile() {
    const blob = new Blob([JSON.stringify({ format: 'plctrain-ladder', version: 1, program: this.prog }, null, 1)], { type: 'application/json' });
    const a = h('a', { href: URL.createObjectURL(blob), download: 'ladder_' + new Date().toISOString().slice(0, 10) + '.json' });
    document.body.appendChild(a); a.click(); a.remove();
  }
  importFile() {
    const inp = h('input', { type: 'file', accept: '.json' });
    inp.onchange = async () => {
      try {
        const j = JSON.parse(await inp.files[0].text());
        if (!j.program || !j.program.rows) throw new Error('形式が違います');
        this.snapshot(); this.loadProgram(j.program, { keepUndo: true }); toast('読み込みました', 'ok');
      } catch (err) { toast('読み込めませんでした: ' + err.message, 'err'); }
    };
    inp.click();
  }

  // ---------- シミュレーションループ ----------
  loop(now) {
    if (this.destroyed) return;
    let dt = Math.min(100, now - this.last);
    this.last = now;
    this.acc += dt;
    const o = this.online;
    const TICK = 10;
    while (this.acc >= TICK) {
      this.acc -= TICK;
      const x = this.wiring.inputs();
      this.lastInputs = x;
      for (const k in x) o.plc.setBit(k, x[k]);
      if (o.running()) o.plc.scan(TICK);
      this.trace.sample(o.plc, TICK, this);
      const act = this.wiring.actuators((d) => (o.running() ? !!o.plc.getBit(d) : false));
      this.machine.step(TICK, act);
      if (o.running()) for (const d of ['Y20', 'Y21', 'Y22', 'Y23', 'Y24', 'Y25']) if (o.plc.getBit(d)) this.emit('on:' + d);
    }
    this.draw();
    this.machineView.draw();
    this.plcView.update();
    this.updateStatus();
    this.raf = requestAnimationFrame(this.loop);
  }

  updateStatus() {
    const o = this.online;
    const modeName = { write: '書込モード', read: '読出モード', monitor: 'モニタ中' }[this.mode];
    const conn = o.conn.tested ? (o.conn.iface === 'USB' ? '接続先: USB' : `接続先: Ethernet ${o.conn.plcIp}`) : '接続先: 未設定';
    const plcSt = !o.plcProgram ? 'PLC: プログラムなし' : o.running() ? 'PLC: RUN' : 'PLC: STOP';
    const run = o.running(), on = o.conn.tested && o.connectedNow();
    const ms = `<span class="ms-l"><i class="led green ${on && run ? 'on' : ''}"></i>${!on ? 'オフライン' : run ? 'RUN' : 'STOP'}</span><span>${on && run ? (o.plc.scanTimeMs + 9.5).toFixed(1) + ' ms' : '---'}</span><span>${on ? '自局 ' + (o.conn.iface === 'USB' ? 'USB' : 'Ethernet') : '未接続'}</span>${this.mode === 'monitor' ? '<span class="ms-m">モニタ実行中</span>' : ''}`;
    if (ms !== this._ms) { this.monStat.innerHTML = ms; this._ms = ms; }
    const nk = [this.hasDirty(), !!this.devMem, o.conn.tested, o.conn.iface, o.conn.plcIp].join();
    if (nk !== this._nk) { this._nk = nk; this.renderNav(); }
    for (const [c, m] of [['mode-w', 'write'], ['mode-m', 'monitor']]) this.root.querySelector('.tb.' + c).classList.toggle('on', this.mode === m);
    const html = `<span class="st-mode m-${this.mode}">${modeName}</span><span>${conn}</span><span>${plcSt}</span>` +
      `<span>${this.hasDirty() ? '<b class="warn">未変換あり</b>' : '変換済'}</span><span>${countSteps(this.prog)} ステップ</span>` +
      `<span>スキャンタイム ${o.running() ? (o.plc.scanTimeMs + 9.5).toFixed(1) + 'ms' : '-'}</span><span>カーソル ${this.cur.r + 1}行 ${this.cur.c + 1}列</span>` +
      (this.lineMode ? `<span class="st-mode m-line">${this.lineMode === 'draw' ? '罫線入力中' : '罫線削除中'}（Escで終了）</span>` : '');
    if (html !== this._st) { this.status.innerHTML = html; this._st = html; }
    const t = `[PRG]${{ write: '書込', read: '読出', monitor: 'モニタ' }[this.mode]} MAIN ${countSteps(this.prog)}ステップ${this.hasDirty() ? ' *' : ''}`;
    if (t !== this.tabTitle.textContent) this.tabTitle.textContent = t;
  }

  // ---------- 描画 ----------
  draw() {
    const avail = this.wrap.clientWidth - GUT - 14;
    this.CW = Math.max(48, Math.min(CW0, Math.floor(avail / COLS)));
    const rows = this.prog.rows;
    const nRows = rows.length + 1;
    const W = GUT + COLS * this.CW + 12, H = TOP + nRows * RH + 20;
    const dpr = window.devicePixelRatio || 1;
    if (this.canvas.width !== W * dpr || this.canvas.height !== H * dpr) {
      this.canvas.width = W * dpr; this.canvas.height = H * dpr;
      this.canvas.style.width = W + 'px'; this.canvas.style.height = H + 'px';
    }
    const ctx = this.canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
    const mon = this.mode === 'monitor';
    const plc = this.online.plc;
    const BLUE = '#1e5bff';
    const comments = this.prog.comments || {};
    const steps = rungStartSteps(this.prog);
    const errMap = new Map(this.errors.map((e) => [e.r * COLS + e.c, e]));
    const bx = (c) => GUT + c * this.CW;
    const yc = (r) => TOP + r * RH + 26;

    // 行背景
    for (let r = 0; r < rows.length; r++) {
      const y = TOP + r * RH;
      if (rows[r].dirty) { ctx.fillStyle = '#d9d9d9'; ctx.fillRect(GUT, y, COLS * this.CW, RH); }
      if (this.marks.has(r)) { ctx.fillStyle = 'rgba(200,60,220,.18)'; ctx.fillRect(GUT, y, COLS * this.CW, RH); }
      if (steps.has(r)) { ctx.fillStyle = '#555'; ctx.font = '12px monospace'; ctx.textAlign = 'right'; ctx.fillText(String(steps.get(r)), GUT - 8, yc(r) + 4); }
    }
    // 母線
    ctx.strokeStyle = '#000'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(GUT, TOP); ctx.lineTo(GUT, TOP + nRows * RH); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(bx(COLS), TOP); ctx.lineTo(bx(COLS), TOP + rows.length * RH); ctx.stroke();
    ctx.lineWidth = 1.5;

    const label = (txt, x, y, color = '#000') => { ctx.fillStyle = color; ctx.font = '12px "Consolas", monospace'; ctx.textAlign = 'center'; ctx.fillText(txt, x, y); };
    const cmt = (dev, x, y) => {
      if (!this.showComments || !dev) return;
      const s = comments[dev];
      if (!s) return;
      ctx.fillStyle = '#0a7a3a'; ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
      const per = Math.max(5, Math.floor(this.CW / 10.5));
      ctx.fillText(s.slice(0, per), x, y);
      if (s.length > per) ctx.fillText(s.slice(per, per * 2), x, y + 11);
    };
    const wordVal = (op) => {
      const d = parseDev(op);
      if (!d) return '';
      return String(plc.getWord(d));
    };

    for (let r = 0; r < rows.length; r++) {
      const row = rows[r];
      const y = yc(r);
      for (let c = 0; c < COLS; c++) {
        const cell = row.cells[c];
        const x = bx(c);
        if (row.v[c] && c > 0) {
          ctx.strokeStyle = '#000'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, yc(r + 1)); ctx.stroke();
        }
        if (!cell) continue;
        ctx.strokeStyle = '#000';
        const line = (a, b) => { ctx.beginPath(); ctx.moveTo(a, y); ctx.lineTo(b, y); ctx.stroke(); };
        const cx = x + this.CW / 2;
        switch (cell.t) {
          case 'H': line(x, x + this.CW); break;
          case 'NO': case 'NC': case 'P': case 'F': {
            const b1 = x + this.CW * 0.38, b2 = x + this.CW * 0.62;
            const on = mon && (cell.t === 'NC' ? !plc.getBit(cell.d) : !!plc.getBit(cell.d));
            if (on) { ctx.fillStyle = BLUE; ctx.fillRect(b1, y - 9, b2 - b1, 18); }
            line(x, b1); line(b2, x + this.CW);
            ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(b1, y - 10); ctx.lineTo(b1, y + 10); ctx.moveTo(b2, y - 10); ctx.lineTo(b2, y + 10); ctx.stroke(); ctx.lineWidth = 1.5;
            if (cell.t === 'NC') { ctx.beginPath(); ctx.moveTo(b1 - 2, y + 10); ctx.lineTo(b2 + 2, y - 10); ctx.stroke(); }
            if (cell.t === 'P' || cell.t === 'F') {
              ctx.strokeStyle = on ? '#fff' : '#000'; ctx.beginPath();
              const up = cell.t === 'P';
              ctx.moveTo(cx, y + 7); ctx.lineTo(cx, y - 7);
              if (up) { ctx.moveTo(cx - 4, y - 3); ctx.lineTo(cx, y - 7); ctx.lineTo(cx + 4, y - 3); }
              else { ctx.moveTo(cx - 4, y + 3); ctx.lineTo(cx, y + 7); ctx.lineTo(cx + 4, y + 3); }
              ctx.stroke(); ctx.strokeStyle = '#000';
            }
            label(cell.d, cx, y - 14);
            if (mon && /^[TC]\d/.test(cell.d)) label(wordVal(cell.d), cx, y + 22, '#a40');
            else cmt(cell.d, cx, y + 22);
            break;
          }
          case 'CMP': {
            const on = mon && plc.evalContact(cell, true, -1);
            ctx.fillStyle = on ? BLUE : '#fff'; ctx.fillRect(x + 3, y - 9, this.CW - 6, 18);
            ctx.strokeRect(x + 3, y - 9, this.CW - 6, 18);
            ctx.fillStyle = on ? '#fff' : '#000'; ctx.font = '11px monospace'; ctx.textAlign = 'center';
            ctx.fillText(`${cell.op} ${cell.a} ${cell.b}`, cx, y + 4);
            if (mon) label(`${wordVal(cell.a)} : ${parseDev(cell.b) ? wordVal(cell.b) : cell.b}`, cx, y + 22, '#a40');
            else cmt(cell.a, cx, y + 22);
            break;
          }
          case 'OUT': {
            const on = mon && !!plc.getBit(cell.d) || (mon && /^[TC]/.test(cell.d) && this.coilOn(cell.d));
            line(x, cx - 12); line(cx + 12, x + this.CW);
            if (on) { ctx.fillStyle = BLUE; ctx.beginPath(); ctx.ellipse(cx, y, 11, 10, 0, 0, 7); ctx.fill(); }
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(cx + 6, y, 12, Math.PI * 0.75, Math.PI * 1.25); ctx.stroke();
            ctx.beginPath(); ctx.arc(cx - 6, y, 12, -Math.PI * 0.25, Math.PI * 0.25); ctx.stroke();
            ctx.lineWidth = 1.5;
            label(cell.d + (cell.k ? ' ' + cell.k : ''), cx, y - 14);
            if (mon && cell.k) label(wordVal(cell.d), cx, y + 22, '#a40');
            else cmt(cell.d, cx, y + 22);
            break;
          }
          default: { // SET/RST/PLS/FN
            const txt = cell.t === 'FN' ? `${cell.name} ${cell.ops.join(' ')}` : `${cell.t} ${cell.d}`;
            ctx.font = '12px monospace';
            const tw = Math.max(this.CW - 10, ctx.measureText(txt).width + 18);
            const x2 = x + this.CW - 2, x1 = x2 - tw;
            ctx.fillStyle = row.dirty ? '#d9d9d9' : '#fff'; ctx.fillRect(x1 - 2, y - 12, tw + 4, 24);
            line(x1 - 2, x1 + 1);
            const on = mon && cell.t === 'SET' && !!plc.getBit(cell.d);
            if (on) { ctx.fillStyle = 'rgba(30,91,255,.18)'; ctx.fillRect(x1, y - 10, tw, 20); }
            ctx.lineWidth = 2; ctx.beginPath();
            ctx.moveTo(x1 + 5, y - 10); ctx.lineTo(x1, y - 10); ctx.lineTo(x1, y + 10); ctx.lineTo(x1 + 5, y + 10);
            ctx.moveTo(x2 - 5, y - 10); ctx.lineTo(x2, y - 10); ctx.lineTo(x2, y + 10); ctx.lineTo(x2 - 5, y + 10);
            ctx.stroke(); ctx.lineWidth = 1.5;
            ctx.fillStyle = '#000'; ctx.textAlign = 'center'; ctx.fillText(txt, (x1 + x2) / 2, y + 4);
            if (mon && cell.t === 'FN') label(cell.ops.filter((o) => parseDev(o)).map((o) => `${o}=${wordVal(o)}`).join(' '), (x1 + x2) / 2, y + 22, '#a40');
            else if (mon && cell.t !== 'FN' && cell.d) label(`${cell.d}=${plc.getBit(cell.d) ? 'ON' : 'OFF'}`, (x1 + x2) / 2, y + 22, '#a40');
            else cmt(cell.d || (cell.ops && cell.ops[cell.ops.length - 1]), (x1 + x2) / 2, y + 22);
          }
        }
        const er = errMap.get(r * COLS + c);
        if (er) { ctx.strokeStyle = er.warn ? '#e90' : '#e11'; ctx.lineWidth = 2.5; ctx.strokeRect(x + 2, TOP + r * RH + 2, this.CW - 4, RH - 4); ctx.lineWidth = 1.5; }
      }
    }
    // END
    const ey = yc(rows.length);
    ctx.strokeStyle = '#000';
    ctx.beginPath(); ctx.moveTo(GUT, ey); ctx.lineTo(bx(COLS) - 70, ey); ctx.stroke();
    ctx.lineWidth = 2; ctx.strokeRect(bx(COLS) - 70, ey - 10, 66, 20); ctx.lineWidth = 1.5;
    ctx.fillStyle = '#000'; ctx.textAlign = 'center'; ctx.font = 'bold 12px monospace'; ctx.fillText('END', bx(COLS) - 37, ey + 4);
    ctx.font = '12px monospace'; ctx.textAlign = 'right'; ctx.fillStyle = '#555'; ctx.fillText(String(steps.get('END')), GUT - 8, ey + 4);

    // カーソル
    const { r, c } = this.cur;
    ctx.strokeStyle = this.mode === 'monitor' ? '#f60' : '#0040ff'; ctx.lineWidth = 2.5;
    ctx.strokeRect(bx(c) + 1, TOP + r * RH + 1, this.CW - 2, RH - 2); ctx.lineWidth = 1.5;
  }

  coilOn(dev) {
    const d = parseDev(dev); if (!d) return false;
    return d.type === 'T' ? !!this.online.plc.mem.TC[d.n] : d.type === 'C' ? !!this.online.plc.mem.CC[d.n] : false;
  }

  // レッスン用：変換済みかつエラーなしのプログラムか
  isConvertedOk() { return !this.hasDirty() && validate(this.prog).filter((e) => !e.warn).length === 0 && findRungs(this.prog.rows).length > 0; }
}

export { RH };

// ---------- 命令一覧・入力補完用のデータ ----------
const MN_ALL = (() => {
  const out = [];
  const seen = new Set();
  const add = (mn, form, desc) => { if (!seen.has(mn)) { seen.add(mn); out.push({ mn, form, desc }); } };
  for (const [mn, cat, form, desc] of INSTR_LIST) {
    if (/\s/.test(mn)) continue;
    add(mn, form, desc);
    if (cat === '比較') {
      const op = mn.slice(2);
      add('AND' + op, form.replace(/^LD/, 'AND'), '直列の比較接点：' + desc);
      add('OR' + op, form.replace(/^LD/, 'OR'), '並列の比較接点：' + desc);
    }
  }
  const alias = { ADD: '+', SUB: '-', MUL: '*', DIV: '/' };
  for (const [a, b] of Object.entries(alias)) { const m = out.find((x) => x.mn === b); add(a, m.form.replace(b, a), m.desc); }
  for (const b of P_OK) {
    const m = out.find((x) => x.mn === b);
    if (m) add(b + 'P', m.form.replace(b, b + 'P'), 'P付き＝立上りの1スキャンだけ実行。' + m.desc);
  }
  return out;
})();
const MN_INDEX = new Set(MN_ALL.map((m) => m.mn));

export function openInstrList(ed) {
  const filter = h('input', { class: 'num-in', style: { width: '220px', textAlign: 'left' }, placeholder: '絞り込み（例: MOV, タイマ, 比較）' });
  const tbl = h('table', { class: 'tbl instr-tbl' });
  const render = () => {
    const q = filter.value.trim().toUpperCase();
    tbl.innerHTML = '';
    tbl.appendChild(h('tr', {}, h('th', {}, '分類'), h('th', {}, '命令'), h('th', {}, '書き方（例）'), h('th', {}, '説明'), h('th', {}, 'キー')));
    for (const [mn, cat, form, desc, key] of INSTR_LIST) {
      if (q && !(mn + cat + form + desc).toUpperCase().includes(q)) continue;
      const tr = h('tr', { class: 'instr-row', title: 'クリックで回路入力に入れる' }, h('td', {}, cat), h('td', {}, h('b', {}, mn)), h('td', {}, h('code', {}, form)), h('td', {}, desc), h('td', {}, key));
      tr.onclick = () => {
        const box = document.querySelector('.in-box .in-text');
        if (box) { box.value = form; box.dispatchEvent(new Event('input')); box.focus(); return; }
        if (!ed || ed.mode !== 'write') return;
        ed.openInput(cat === '出力' && /^OUT/.test(form) ? 'OUT' : cat === '接点' || cat === '比較' ? 'LD' : 'SET', form);
      };
      tbl.appendChild(tr);
    }
  };
  filter.oninput = render;
  render();
  const body = h('div', { class: 'instr-win' },
    h('div', { class: 'btn-row left' }, filter, h('span', { class: 'note' }, '行をクリックすると回路入力に書き方が入ります')),
    tbl,
    h('h4', {}, '使えるデバイス'),
    h('table', { class: 'tbl' },
      ...[['X', '入力（センサ・スイッチ）', 'X0〜'], ['Y', '出力（電磁弁・ランプ）', 'Y20〜'], ['M / L / B', '内部リレー（Lは停電保持）', 'M0〜'], ['T', 'タイマ（100ms）', 'T0〜'], ['C', 'カウンタ', 'C0〜'], ['D', 'データレジスタ（16ビット）', 'D0〜'], ['SM / SD', '特殊リレー・特殊レジスタ（SM400 常時ON など）', ''], ['K', '10進定数', 'K10']]
        .map(([a, b, c]) => h('tr', {}, h('td', {}, h('b', {}, a)), h('td', {}, b), h('td', {}, c)))),
    h('p', { class: 'note' }, '命令の後ろの「P」（MOVP・INCP など）は、回路がONになった瞬間の1回だけ実行します。Pなしは ONの間 毎スキャン実行します（INC を Pなしで使うと一気に数が増えるので注意）。'),
    h('p', { class: 'note' }, 'このシミュレーターで使えるのは上の命令です。実機（三菱 iQ-R/Q/FX）には他にも多くの応用命令があります（比較 CMP、シフト SFT、データ変換 BCD/BIN、浮動小数点 E+ など）。'));
  win('命令一覧', body, { width: 820 });
}

export function openKeyHelp() {
  const rows = [
    ['F5 / Shift+F5', 'a接点 / 並列a接点'], ['F6 / Shift+F6', 'b接点 / 並列b接点'], ['Shift+F7 / Shift+F8', '立上り / 立下りパルス接点'],
    ['F7', 'コイル（OUT）'], ['F8', '応用命令（SET, MOV など）'],
    ['既存の接点の上で F5 / F6', 'デバイスはそのままで a接点 ⇔ b接点 に上書き'],
    ['Enter / ダブルクリック', 'カーソル位置の命令を編集（記号の選択を変えると上書き）'],
    ['英数字キー', 'そのまま回路入力を開く（例: X0 と打つ）'],
    ['Ctrl + → ← ↑ ↓', '罫線を引く（カーソルが進みながら横線・縦線を書く）'],
    ['Ctrl + Shift + → ← ↑ ↓', '罫線を消す'],
    ['F10 / Alt+F9', '罫線入力モード / 罫線削除モード（マウスでなぞる。Escで終了）'],
    ['F9 / Shift+F9', '横線 / 縦線 入力'], ['Ctrl+F9 / Ctrl+F10', '横線 / 縦線 削除'],
    ['Shift+Insert / Shift+Delete', '行挿入 / 行削除'], ['Delete', 'カーソル位置の命令を削除'],
    ['F4', '変換'], ['F3 / Ctrl+F3', 'モニタ開始 / 停止'], ['F2', '書込モード'], ['Ctrl+Z / Ctrl+Y', '元に戻す / やり直し'], ['Ctrl+F', 'デバイス検索'],
    ['回路入力で ↑↓ / Tab', '候補（命令・デバイス）を選ぶ / 確定'],
  ];
  win('キー操作一覧', h('div', {}, h('table', { class: 'tbl' }, ...rows.map(([a, b]) => h('tr', {}, h('td', {}, h('b', {}, a)), h('td', {}, b)))),
    h('p', { class: 'note' }, 'GX Works の操作に合わせていますが、一部の割り当て（罫線の削除キーなど）はバージョンや設定で異なる場合があります。')), { width: 560 });
}
