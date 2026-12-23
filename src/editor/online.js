// オンライン機能（接続先指定・PLC書込/読出/照合・リモート操作）とPLC本体の表示
import { h, toast, win, confirmBox, store } from '../ui.js';
import { PLC, cloneProgram, programsEqual, diffRows, countSteps } from '../plc/plc.js';
import { icon } from './icons.js';

export const PLC_IP = '192.168.3.39';

export class OnlineState {
  constructor(init = {}) {
    this.plc = new PLC();
    this.conn = { iface: 'USB', pcIp: '192.168.1.10', plcIp: '192.168.3.250', tested: false, ...(init.conn || {}) };
    this.cable = { usb: false, eth: false, ...(init.cable || {}) };
    this.switchPos = init.switchPos || 'STOP';     // 本体スイッチ
    this.remoteStop = false;                        // リモートSTOP中
    this.plcProgram = null;                         // PLC内のプログラム
    this.plcComments = null;
    this.plcHasComments = false;
    if (init.plcProgram) this.setPlcProgram(init.plcProgram, init.plcComments !== false);
  }
  setPlcProgram(p, withComments = true) {
    this.plcProgram = cloneProgram(p);
    this.plcHasComments = withComments;
    this.plcComments = withComments ? { ...(p.comments || {}) } : {};
    this.plc.load(this.plcProgram);
    this.plc.clearDevices(true);
  }
  hasProgram() { return !!this.plcProgram; }
  running() { return this.hasProgram() && this.switchPos === 'RUN' && !this.remoteStop; }
  errorState() { return !this.hasProgram() && this.switchPos === 'RUN'; }
  connectedNow() {
    if (this.conn.iface === 'USB') return this.cable.usb;
    return this.cable.eth && this.ethOk();
  }
  ethOk(c = this.conn) {
    const ip = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
    const a = c.pcIp.match(ip), b = c.plcIp.match(ip);
    if (!a || !b) return false;
    if ([...a.slice(1), ...b.slice(1)].some((x) => +x > 255)) return false;
    if (c.plcIp !== PLC_IP) return false;
    if (a.slice(1, 4).join('.') !== b.slice(1, 4).join('.')) return false;
    const host = +a[4];
    if (host === 0 || host === 255 || c.pcIp === c.plcIp) return false;
    return true;
  }
}

// ---------- PLC本体の表示（CPUユニット＋I/Oユニット） ----------
export class PlcUnitView {
  constructor(container, ed) {
    this.ed = ed;
    const o = ed.online;
    this.root = h('div', { class: 'plc-unit' });
    container.appendChild(h('div', { class: 'panel-title' }, 'PLC本体（CPU・入力・出力ユニット）'));
    container.appendChild(this.root);
    const led = (name, color) => { const e = h('span', { class: 'led ' + color }); return [e, h('div', { class: 'led-row' }, e, h('span', {}, name))]; };
    const [lp, rp] = led('POWER', 'green');
    const [lr, rr] = led('RUN', 'green');
    const [le, re] = led('ERROR', 'red');
    this.leds = { lp, lr, le };
    this.sw = h('div', { class: 'runsw', title: 'クリックで RUN / STOP 切替' }, h('div', { class: 'knob' }), h('span', { class: 'lbl-run' }, 'RUN'), h('span', { class: 'lbl-stop' }, 'STOP'));
    this.sw.onclick = () => {
      o.switchPos = o.switchPos === 'RUN' ? 'STOP' : 'RUN';
      if (o.switchPos === 'RUN') o.remoteStop = false;
      ed.emit('switch:' + o.switchPos);
    };
    const rst = h('button', { class: 'btn tiny', title: 'リセット（エラー解除・デバイスクリア）' }, 'RESET');
    rst.onclick = () => { if (o.switchPos === 'RUN') { toast('RESETはSTOP状態で行います', 'warn'); return; } o.plc.clearDevices(true); toast('PLCをリセットしました（デバイスクリア）', 'ok'); };
    this.usb = h('div', { class: 'port usb', title: 'USBポート（クリックでケーブル抜き差し）' }, 'USB');
    this.eth = h('div', { class: 'port eth', title: 'Ethernetポート（クリックでLANケーブル抜き差し）' }, 'LAN');
    this.usb.onclick = () => { o.cable.usb = !o.cable.usb; ed.emit('cable:usb'); toast(o.cable.usb ? 'USBケーブルを接続しました' : 'USBケーブルを外しました'); };
    this.eth.onclick = () => { o.cable.eth = !o.cable.eth; ed.emit('cable:eth'); toast(o.cable.eth ? 'LANケーブルを接続しました' : 'LANケーブルを外しました'); };
    const cpu = h('div', { class: 'unit cpu' },
      h('div', { class: 'unit-name' }, 'CPU'),
      h('div', { class: 'cpu-leds' }, rp, rr, re), this.sw, rst,
      h('div', { class: 'ports' }, this.usb, this.eth),
      h('div', { class: 'ip-label' }, 'IP: ' + PLC_IP));
    const io = (pref, base, n, label) => {
      const cells = [];
      const grid = h('div', { class: 'io-grid' });
      for (let i = 0; i < n; i++) {
        const name = pref + (base + i).toString(16).toUpperCase();
        const l = h('span', { class: 'io-led' }, (base + i).toString(16).toUpperCase().slice(-1));
        l.title = name; cells.push([name, l]); grid.appendChild(l);
      }
      return [cells, h('div', { class: 'unit io' }, h('div', { class: 'unit-name' }, label), grid, h('div', { class: 'io-base' }, `${pref}${base.toString(16).toUpperCase()}〜`))];
    };
    const [xi, xu] = io('X', 0, 16, '入力 DC24V');
    const [yi, yu] = io('Y', 0x20, 16, '出力 リレー');
    this.ioLeds = [...xi, ...yi];
    this.root.append(h('div', { class: 'unit psu' }, h('div', { class: 'unit-name' }, '電源'), h('span', { class: 'led green on' }), h('div', { class: 'psu-txt' }, 'AC100-240V')), cpu, xu, yu);
  }

  update() {
    const o = this.ed.online;
    const t = performance.now();
    this.leds.lp.classList.add('on');
    this.leds.lr.classList.toggle('on', o.running());
    this.leds.le.classList.toggle('on', o.errorState() && Math.floor(t / 300) % 2 === 0);
    this.sw.classList.toggle('run', o.switchPos === 'RUN');
    this.usb.classList.toggle('plugged', o.cable.usb);
    this.eth.classList.toggle('plugged', o.cable.eth);
    for (const [name, el] of this.ioLeds) {
      const on = name[0] === 'X' ? !!o.plc.getBit(name) : (o.running() && !!o.plc.getBit(name));
      if (el._on !== on) { el.classList.toggle('on', on); el._on = on; }
    }
  }
}

// ---------- 接続先指定（GX Works の画面構成に合わせる） ----------
// 段ごとに「どのI/Fを使うか」をアイコンで選ぶ。この教材で使わないI/Fは薄く表示して選べなくする
export function openConnDialog(ed) {
  const o = ed.online;
  const c = { ...o.conn };
  const detail = h('div', { class: 'cn-detail' });
  const res = h('div', { class: 'conn-res' });
  const plcIp = h('input', { value: c.plcIp, class: 'ip', 'aria-label': 'PLC側 IPアドレス' });
  const pcIp = h('input', { value: c.pcIp, class: 'ip', 'aria-label': 'パソコン側 IPアドレス' });
  [plcIp, pcIp].forEach((x) => x.addEventListener('keydown', (e) => e.stopPropagation()));
  const opt = (ic, label, val, key) => h('button', { class: 'cn-if' + (val ? '' : ' na'), 'data-if': val || '', disabled: !val, title: val ? label : `${label}（この教材では使いません）`, onclick: () => { if (key) { c.iface = val; sync(); } } }, icon(ic, 26), h('span', {}, label));
  const row = (title, ic, opts, info) => h('div', { class: 'cn-row' }, h('div', { class: 'cn-side' }, icon(ic, 30), h('b', {}, title)), h('div', { class: 'cn-main' }, h('div', { class: 'cn-ifs' }, ...opts), info));
  const r1 = row('パソコン側I/F', 'gen', [opt('usb', 'シリアル/USB', 'USB', true), opt('eth', 'Ethernetボード', 'ETH', true), opt('gen', 'CC-Link IEボード'), opt('gen', 'CC-Linkボード'), opt('gen', 'バス接続')], detail);
  const info2 = h('div', { class: 'cn-info' });
  const r2 = row('PLC側I/F', 'cpu', [opt('cpu', 'CPUユニット', 'CPU'), opt('eth', 'Ethernetユニット'), opt('gen', 'CC-Link IE'), opt('gen', 'C24（シリアル）'), opt('gen', 'GOT')], info2);
  const r3 = row('他局指定', 'none', [opt('none', '他局指定なし', 'OWN'), opt('gen', '他局（単一ネットワーク）'), opt('gen', '他局（異種ネットワーク）')],
    h('div', { class: 'cn-info' }, '交信時間チェック ', h('b', {}, '10'), ' 秒　　リトライ回数 ', h('b', {}, '0'), ' 回　　→ ケーブルでつながったCPU（自局）に直接アクセスします'));
  r2.querySelector('[data-if="CPU"]').classList.add('on'); r3.querySelector('[data-if="OWN"]').classList.add('on');
  const win7 = h('fieldset', { class: 'cn-win' }, h('legend', {}, '🖥 Windows側の設定（GX Worksの外：コントロールパネル → ネットワーク）'),
    h('label', {}, 'パソコンのIPアドレス ', pcIp), h('span', { class: 'note' }, 'サブネットマスク 255.255.255.0'));
  const cpuName = h('input', { class: 'cn-cpu', readOnly: true, value: '' });
  const sync = () => {
    r1.querySelectorAll('.cn-if').forEach((b) => b.classList.toggle('on', b.dataset.if === c.iface));
    const usb = c.iface === 'USB';
    detail.innerHTML = '';
    detail.append(...(usb ? [h('span', {}, '接続種別 ', h('b', {}, 'USB')), h('span', { class: 'note' }, '（RS-232Cの古い機種では COMポート番号と伝送速度を設定します）')]
      : [h('span', {}, 'ネットワーク種別 ', h('b', {}, 'Ethernetボード')), h('span', {}, 'プロトコル ', h('b', {}, 'TCP'))]));
    info2.innerHTML = '';
    info2.append(...(usb ? [h('span', {}, 'PLCシリーズ／モード ', h('b', {}, 'CPUユニット（自局）'))] : [h('label', {}, 'PLC側 IPアドレス ', plcIp), h('span', { class: 'note' }, 'CPUユニット前面のラベルで確認')]));
    win7.classList.toggle('hidden', usb);
    res.innerHTML = ''; cpuName.value = '';
  };
  const read = () => ({ iface: c.iface, plcIp: plcIp.value.trim(), pcIp: pcIp.value.trim() });
  const test = () => {
    const nc = read();
    o.conn = { ...o.conn, ...nc, tested: false };
    let ok = false, why = [];
    if (nc.iface === 'USB') {
      ok = o.cable.usb;
      if (!ok) why = ['USBケーブルが接続されていない（右の「PLC本体」のUSBポートをクリックして接続）', 'USBドライバが未インストール', 'PLCの電源が入っていない'];
    } else {
      ok = o.cable.eth && o.ethOk(nc);
      if (!o.cable.eth) why.push('LANケーブルが接続されていない（PLC本体のLANポートをクリック）');
      if (nc.plcIp !== PLC_IP) why.push('PLC側IPアドレスが違う（CPUユニットに貼られたラベルを確認）');
      const seg = (x) => x.split('.').slice(0, 3).join('.');
      if (seg(nc.plcIp) !== seg(nc.pcIp)) why.push('パソコンとPLCのネットワークアドレス（IPの前3つ）が違う → PCのIPを同じセグメントに設定');
      if (nc.pcIp === nc.plcIp) why.push('パソコンとPLCのIPアドレスが重複している');
      if (!why.length && !ok) why.push('IPアドレスの書式が正しくない（0〜255の数字4つ）');
    }
    cpuName.value = '';
    if (ok) {
      o.conn.tested = true;
      cpuName.value = 'CPU（シミュレータ）';
      res.innerHTML = `<div class="ok-box">ℹ CPUユニットとの接続に成功しました。（${nc.iface === 'USB' ? 'USB' : 'Ethernet ' + nc.plcIp}）</div>`;
      ed.emit('connTest:' + nc.iface);
    } else {
      res.innerHTML = `<div class="err-box">✖ PLCとの通信ができません。<br><b>考えられる原因：</b><ul>${why.map((x) => `<li>${x.replace(/</g, '&lt;')}</li>`).join('')}</ul></div>`;
      ed.emit('connFail:' + nc.iface);
    }
    res.scrollIntoView({ block: 'nearest' });
  };
  const image = () => win('システムイメージ', h('div', { class: 'cn-img' }, h('div', {}, icon('gen', 46), h('span', {}, 'パソコン')), h('i', {}, c.iface === 'USB' ? '── USBケーブル ──' : '── LANケーブル（TCP） ──'), h('div', {}, icon('cpu', 46), h('span', {}, 'CPUユニット（自局）'))), { width: 460 });
  const save = () => { const nc = read(); if (nc.iface !== o.conn.iface || nc.plcIp !== o.conn.plcIp || nc.pcIp !== o.conn.pcIp) o.conn = { ...o.conn, ...nc, tested: false }; ed.emit('connSave'); w.close(); };
  const body = h('div', { class: 'cn-dlg' },
    h('div', { class: 'cn-left' }, r1, r2, r3, win7, res),
    h('div', { class: 'cn-btns' },
      h('button', { class: 'btn', title: 'USBケーブルでCPUに直結する設定にする', onclick: () => { c.iface = 'USB'; sync(); } }, 'PLC直結接続設定'),
      h('button', { class: 'btn', onclick: test }, '通信テスト'),
      h('label', {}, 'CPU形名', cpuName),
      h('button', { class: 'btn', onclick: image }, 'システムイメージ...'),
      h('span', { style: { flex: 1 } }),
      h('button', { class: 'btn primary', onclick: save }, 'OK'), h('button', { class: 'btn', onclick: () => w.close() }, 'キャンセル')));
  sync();
  const w = win('接続先指定  Connection1', body, { width: 760, y: Math.max(30, window.innerHeight * 0.08) });
}

// ---------- 書込・読出の実行ウィンドウ（処理ごとの経過を表示） ----------
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function progressBar(title, ms = 1200, steps = ['処理中']) {
  const bar = h('div', { class: 'pbar' }, h('div', { class: 'pbar-in' }));
  const log = h('div', { class: 'px-log' });
  const pct = h('span', {}, '0%');
  const auto = h('input', { type: 'checkbox', checked: store.get('gxAutoClose', true) });
  auto.onchange = () => store.set('gxAutoClose', auto.checked);
  const btn = h('button', { class: 'btn', disabled: true }, '閉じる');
  const done = new Promise((res) => { btn.onclick = res; });
  const w = win(title, h('div', { class: 'px' }, h('div', { class: 'px-row' }, bar, pct), log, h('div', { class: 'px-foot' }, h('label', { class: 'chk' }, auto, ' 処理が完了したら、自動的にウィンドウを閉じる'), btn)), { modal: true, width: 460 });
  w.el.querySelector('.win-x').remove();
  for (let i = 0; i < steps.length; i++) {
    const line = h('div', {}, `${steps[i]}：処理中...`); log.appendChild(line); log.scrollTop = 1e6;
    await wait(ms / steps.length);
    line.textContent = `${steps[i]}：完了`; line.className = 'ok';
    const p = Math.round((i + 1) / steps.length * 100); bar.firstChild.style.width = p + '%'; pct.textContent = p + '%';
  }
  if (!auto.checked) { log.appendChild(h('div', {}, `${title}：正常に終了しました。`)); btn.disabled = false; btn.focus(); await done; }
  w.close();
}

function checkOnline(ed) {
  const o = ed.online;
  if (!o.conn.tested) { toast('接続先が設定されていません。<b>オンライン → 接続先指定</b>で通信テストを行ってください', 'err', 5000); return false; }
  if (!o.connectedNow()) { toast('PLCとの通信ができません（ケーブル・IP設定を確認）', 'err'); return false; }
  return true;
}

// ---------- オンラインデータ操作（書込・読出・照合を1つの画面で切り替える） ----------
export const writeToPLC = (ed) => openOnlineData(ed, 'write');
export const readFromPLC = (ed) => openOnlineData(ed, 'read');
export const verifyWithPLC = (ed) => openOnlineData(ed, 'verify');

export function openOnlineData(ed, mode) {
  const o = ed.online;
  if (!checkOnline(ed)) return;
  const MODES = { read: ['読出', 'PLC → パソコン'], write: ['書込', 'パソコン → PLC'], verify: ['照合', 'パソコン ⇔ PLC'] };
  const ck = { param: true, prog: true, comment: true, dev: false };
  const tabs = h('div', { class: 'od-tabs' }), tbl = h('table', { class: 'od-tbl' }), mem = h('div', { class: 'od-mem' }), dir = h('div', { class: 'od-dir' });
  const srcProg = () => (mode === 'write' || mode === 'verify' ? ed.prog : o.plcProgram);
  const now = new Date().toLocaleString('ja-JP', { dateStyle: 'short', timeStyle: 'short' });
  const rows = () => {
    const p = srcProg(), st = p ? countSteps(p) : 0;
    const cm = mode === 'read' ? (o.plcHasComments ? Object.keys(o.plcComments || {}).length : 0) : Object.keys(ed.prog.comments || {}).length;
    const dv = mode === 'read' ? (o.plcProgram ? dumpDevices(o.plc) : null) : ed.devMem;
    return [
      { k: 'param', ic: 'param', group: 'パラメータ', name: 'PCパラメータ／ネットワークパラメータ', det: 'I/O割付・ラッチ範囲・IPアドレス', kb: 0.5, ok: mode !== 'read' || !!p },
      { k: 'prog', ic: 'prg', group: 'プログラム（プログラムファイル）', name: 'MAIN', det: `${st} ステップ`, kb: st * 4 / 1024, ok: mode !== 'read' || !!p },
      { k: 'comment', ic: 'cmt', group: 'デバイスコメント', name: 'COMMENT', det: mode === 'read' && !cm ? 'PLC内にありません' : `${cm} 件`, kb: cm * 34 / 1024, ok: mode === 'read' ? cm > 0 : true },
      { k: 'dev', ic: 'mem', group: 'デバイスメモリ', name: 'MAIN', det: dv ? `現在値 ${countDev(dv)} 点（設定値・生産数）` : mode === 'read' ? 'なし' : 'プロジェクトにありません（先にPLC読出）', kb: dv ? 2 : 0, ok: !!dv && mode !== 'verify' },
    ];
  };
  const render = () => {
    tabs.innerHTML = '';
    for (const [k, [l]] of Object.entries(MODES)) tabs.append(h('label', { class: k === mode ? 'on' : '' }, h('input', { type: 'radio', name: 'odm', checked: k === mode, onchange: () => { mode = k; render(); } }), l));
    dir.innerHTML = ''; dir.append(icon(mode, 34), h('b', {}, MODES[mode][1]), h('span', { class: 'note' }, `接続先：${o.conn.iface === 'USB' ? 'USB' : 'Ethernet ' + o.conn.plcIp}（自局）　CPU：${o.running() ? 'RUN' : 'STOP'}`));
    tbl.innerHTML = '';
    tbl.append(h('tr', {}, h('th', {}, 'モジュール名／データ名'), h('th', {}, '対象'), h('th', {}, '詳細'), h('th', {}, '更新日時'), h('th', {}, 'サイズ')));
    tbl.append(h('tr', { class: 'od-root' }, h('td', { colSpan: 5 }, icon('folder', 16), ' CONV01（プロジェクト）')));
    const rs = rows();
    for (const r of rs) {
      const c = h('input', { type: 'checkbox', checked: ck[r.k] && r.ok, disabled: !r.ok, 'data-od': r.k, 'aria-label': r.group });
      c.onchange = () => { ck[r.k] = c.checked; bar(); };
      tbl.append(h('tr', { class: 'od-g' }, h('td', { colSpan: 5 }, '⊟ ', icon('folder', 15), ' ' + r.group)),
        h('tr', { class: r.ok ? '' : 'na' }, h('td', { class: 'od-n' }, icon(r.ic, 16), ' ' + r.name), h('td', { class: 'od-c' }, c), h('td', {}, r.det), h('td', {}, r.ok ? now : '-'), h('td', { class: 'num' }, r.kb ? r.kb.toFixed(1) + ' KB' : '-')));
    }
    bar();
  };
  const sel = () => rows().filter((r) => r.ok && ck[r.k]);
  const bar = () => {
    const TOT = 160, used = o.plcProgram ? countSteps(o.plcProgram) * 4 / 1024 + 0.5 : 0, next = sel().reduce((a, r) => a + r.kb, 0);
    mem.innerHTML = `<span>プログラムメモリ</span><div class="od-bar"><i style="width:${Math.max(0.6, used / TOT * 100)}%"></i>${mode === 'write' ? `<u style="width:${Math.max(0.6, next / TOT * 100)}%"></u>` : ''}</div><span>空き ${(TOT - Math.max(used, mode === 'write' ? next : 0)).toFixed(0)}/${TOT} KB</span>`;
  };
  const set = (f) => { for (const k in ck) ck[k] = f(k); render(); };
  const run = async () => {
    const t = new Set(sel().map((r) => r.k));
    if (!t.size) { toast('対象にチェックを入れてください', 'warn'); return; }
    if (mode === 'verify') { if (!t.has('prog')) { toast('プログラムにチェックを入れてください', 'warn'); return; } w.close(); return doVerify(ed); }
    if (mode === 'read') { if (!t.has('prog') && !t.has('dev')) { toast('プログラムにチェックを入れてください', 'warn'); return; } return doRead(ed, t, () => w.close()); }
    if (!t.has('prog') && !(t.has('dev') && o.plcProgram)) { toast('プログラムにチェックを入れてください', 'warn'); return; }
    return doWrite(ed, t, () => w.close());
  };
  const rel = (ic, l, f) => h('button', { class: 'od-rel', onclick: () => { w.close(); f(); } }, icon(ic, 24), h('span', {}, l));
  const body = h('div', { class: 'od' }, h('div', { class: 'od-top' }, tabs, dir),
    h('div', { class: 'od-sel' }, h('button', { class: 'btn small', onclick: () => set((k) => k === 'param' || k === 'prog') }, 'パラメータ+プログラム'), h('button', { class: 'btn small', onclick: () => set(() => true) }, '全選択'), h('button', { class: 'btn small', onclick: () => set(() => false) }, '全選択解除')),
    h('div', { class: 'od-wrap' }, tbl), mem,
    h('div', { class: 'od-foot' }, h('div', { class: 'od-rels' }, h('span', { class: 'note' }, '関連機能'), rel('cpu', 'リモート操作', () => remoteOp(ed)), rel('diag', 'PLC診断', () => openDiag(ed)), rel('backup', 'バックアップ', () => backupPLC(ed))),
      h('div', { class: 'btn-row' }, h('button', { class: 'btn primary', onclick: run }, '実行'), h('button', { class: 'btn', onclick: () => w.close() }, '閉じる'))));
  const w = win('オンラインデータ操作', body, { modal: true, width: 720, y: Math.max(30, window.innerHeight * 0.1) });
  render();
}

async function doWrite(ed, t, close) {
  const o = ed.online;
  if (t.has('prog') && ed.hasDirty()) {
    const i = await confirmBox('PLC書込', '未変換の回路があります。変換してから書き込みますか？', ['変換して続行', 'キャンセル']);
    if (i !== 0 || !ed.convert()) return;
  }
  if (!o.plcProgram && !t.has('param')) { toast('初回はパラメータも書き込む必要があります', 'err'); return; }
  if (o.running()) {
    const a = await confirmBox('PLC書込', 'PLCはRUN中です。<br>リモートSTOPを実行してから書き込みますか？<br><span class="note">※実機では、設備が停止して安全なことを確認してから行います。</span>', ['リモートSTOPして書込', 'キャンセル']);
    if (a !== 0) return;
    o.remoteStop = true;
    ed.emit('remoteStop');
  }
  close();
  await progressBar('PLC書込', 1200, [t.has('param') && 'パラメータ 書込', t.has('prog') && 'プログラム(MAIN) 書込', t.has('comment') && 'デバイスコメント(COMMENT) 書込', t.has('dev') && 'デバイスメモリ(MAIN) 書込'].filter(Boolean));
  if (t.has('prog')) { o.setPlcProgram(ed.prog, t.has('comment')); ed.emit('write'); if (t.has('comment')) ed.emit('writeComments'); }
  if (t.has('dev') && ed.devMem) { loadDevices(o.plc, ed.devMem); ed.emit('writeDev'); }
  if (o.switchPos === 'RUN') {
    const b = await confirmBox('PLC書込', '書込が完了しました。<br>リモートRUNを実行しますか？', ['はい（RUN）', 'いいえ']);
    if (b === 0) { o.remoteStop = false; ed.emit('remoteRun'); }
  } else {
    toast('書込完了。PLC本体のスイッチが <b>STOP</b> です。RUNにすると運転を開始します', 'ok', 5000);
  }
}

async function doRead(ed, t, close) {
  const o = ed.online;
  if (!o.plcProgram) { toast('PLCにプログラムが書き込まれていません', 'warn'); return; }
  if (t.has('prog')) {
    const i = await confirmBox('PLC読出', '編集中のプログラムは、PLC内のプログラムで<b>上書き</b>されます。<br>よろしいですか？', ['はい', 'いいえ']);
    if (i !== 0) return;
  }
  close();
  await progressBar('PLC読出', 900, [t.has('param') && 'パラメータ 読出', t.has('prog') && 'プログラム(MAIN) 読出', t.has('comment') && 'デバイスコメント(COMMENT) 読出', t.has('dev') && 'デバイスメモリ(MAIN) 読出'].filter(Boolean));
  if (t.has('dev')) { ed.devMem = dumpDevices(o.plc); ed.emit('readDev'); }
  if (t.has('prog')) {
    ed.snapshot();
    const p = cloneProgram(o.plcProgram);
    p.comments = t.has('comment') && o.plcHasComments ? { ...o.plcComments } : {};
    ed.loadProgram(p, { keepUndo: true });
    ed.emit('read');
  }
  if (t.has('prog') && !o.plcHasComments) toast('PLCにデバイスコメントが書き込まれていなかったため、<b>コメントは読み出せませんでした</b>。<br>書込時はコメントも書き込むのがおすすめです', 'warn', 6000);
  else toast('PLC読出が完了しました', 'ok');
}

async function doVerify(ed) {
  const o = ed.online;
  if (!o.plcProgram) { toast('PLCにプログラムが書き込まれていません', 'warn'); return; }
  await progressBar('PLC照合', 600, ['プログラム(MAIN) 照合']);
  ed.emit('verify');
  const same = programsEqual(o.plcProgram, ed.prog);
  ed.marks.clear();
  const d = same ? [] : diffRows(o.plcProgram, ed.prog);
  if (!same) { ed.emit('verifyMismatch'); d.forEach((r) => ed.marks.add(r)); }
  const line = (n, st, ng) => h('tr', { class: ng ? 'ng' : '' }, h('td', {}, n), h('td', {}, `${countSteps(ed.prog)}`), h('td', {}, `${countSteps(o.plcProgram)}`), h('td', {}, st));
  win('照合結果', h('div', {},
    h('table', { class: 'tbl vf' }, h('tr', {}, h('th', {}, 'データ名'), h('th', {}, '照合元（パソコン）ステップ'), h('th', {}, '照合先（PLC）ステップ'), h('th', {}, '結果')), line('プログラム MAIN', same ? '一致' : `不一致（${d.length}行）`, !same)),
    same ? h('div', { class: 'ok-box' }, '✔ PLCとエディタのプログラムは一致しています。')
      : h('div', {}, h('div', { class: 'err-box' }, '✖ 不一致があります。ラダー上の紫色の行が異なります。行番号をクリックすると、その場所へ移動します。'),
        h('div', { class: 'vf-rows' }, ...d.map((r) => h('button', { class: 'btn tiny', onclick: () => { ed.cur = { r, c: 0 }; ed.scrollToCursor(); } }, `${r + 1}行目`))),
        h('p', { class: 'note' }, '現場で誰かがプログラムを変更した可能性があります。どちらが最新か確認してから、PLC読出 または PLC書込 を行いましょう。'))), { width: 500 });
}

// ---------- リモート操作 ----------
export function remoteOp(ed) {
  const o = ed.online;
  if (!checkOnline(ed)) return;
  const st = h('div', { class: 'rm-st' });
  let op = o.running() ? 'STOP' : 'RUN';
  const upd = () => {
    if (!document.body.contains(st)) return;
    const run = o.running();
    const html = `<span class="led green on"></span> MODE　<span class="led green ${run ? 'on' : ''}"></span> RUN　<span class="led red ${o.errorState() ? 'on' : ''}"></span> ERR.<br>CPUの状態 <b>${run ? 'RUN' : 'STOP'}</b>　本体スイッチ <b>${o.switchPos}</b>${o.remoteStop ? '　<b class="warn">リモートSTOP中</b>' : ''}`;
    if (st.innerHTML !== html) st.innerHTML = html;
    requestAnimationFrame(upd);
  };
  const radio = (v, d) => h('label', {}, h('input', { type: 'radio', name: 'rmop', checked: v === op, onchange: () => { op = v; } }), h('b', {}, v), h('span', { class: 'note' }, d));
  const go = async () => {
    const i = await confirmBox('リモート操作', `リモート${op} を実行します。よろしいですか？<br><span class="note">⚠ 実機では設備が動き出す／止まる操作です。周囲の安全を確認してから行います。</span>`, ['はい', 'いいえ']);
    if (i !== 0) return;
    if (op === 'RUN') {
      if (o.switchPos !== 'RUN') { toast('本体スイッチがSTOPのため、リモートRUNできません', 'err'); return; }
      if (!o.plcProgram) { toast('プログラムが書き込まれていません', 'err'); return; }
      o.remoteStop = false; ed.emit('remoteRun');
    } else if (op === 'STOP') { o.remoteStop = true; ed.emit('remoteStop'); } else {
      if (o.running()) { toast('リモートRESETは、STOP状態で行います', 'err'); return; }
      o.plc.clearDevices(true); ed.emit('remoteReset');
    }
    toast(`リモート${op}を実行しました`, 'ok');
  };
  const body = h('div', { class: 'rm' }, h('fieldset', {}, h('legend', {}, 'CPUの状態'), st),
    h('fieldset', {}, h('legend', {}, '操作'), radio('RUN', '演算を開始（本体スイッチがRUNのときのみ有効）'), radio('STOP', '演算を停止し、出力をすべてOFF'), radio('RESET', 'CPUをリセット（STOP中のみ。デバイスをクリア）')),
    h('div', { class: 'btn-row' }, h('button', { class: 'btn primary', onclick: go }, '実行'), h('button', { class: 'btn', onclick: () => w.close() }, '閉じる')));
  const w = win('リモート操作', body, { width: 440 });
  upd();
}

// ---------- PLC診断 ----------
export function openDiag(ed) {
  const o = ed.online;
  if (!checkOnline(ed)) return;
  ed.emit('diag');
  const led = h('div', { class: 'dg-leds' }), cur = h('table', { class: 'tbl dg' }), his = h('table', { class: 'tbl dg' });
  const NAMES = { write: 'PLC書込', read: 'PLC読出', remoteRun: 'リモートRUN', remoteStop: 'リモートSTOP', 'switch:RUN': '本体スイッチ → RUN', 'switch:STOP': '本体スイッチ → STOP', onlineChange: 'RUN中書込', cpuReplace: 'メモリ消去（CPU交換）', remoteReset: 'リモートRESET', restore: 'リストア' };
  let key = '';
  const upd = () => {
    if (!document.body.contains(led)) return;
    const run = o.running(), noProg = !o.plcProgram;
    const k = [run, noProg, o.switchPos, o.remoteStop, ed.hist.length].join();
    if (k !== key) {
      key = k;
      led.innerHTML = [['MODE', 'green', true], ['RUN', 'green', run], ['ERR.', 'red', o.errorState()], ['USER', 'red', false], ['BAT.', 'red', false]].map(([n, c, on]) => `<div><span class="led ${c} ${on ? 'on' : ''}"></span>${n}</div>`).join('');
      const why = noProg ? ['重度', 'パラメータ・プログラムがありません', 'PLC書込（パラメータ＋プログラム）またはリストアを行う'] : null;
      cur.innerHTML = '<tr><th>状態</th><th>現在発生中のエラー</th><th>処置方法</th></tr>' + (why ? `<tr class="ng"><td>${why[0]}</td><td>${why[1]}</td><td>${why[2]}</td></tr>` : `<tr><td>－</td><td>エラーはありません</td><td>${run ? 'RUN中です。動かないときはラダーの条件（モニタ）か、出力より先のハードを確認' : o.remoteStop ? 'リモートSTOP中 → リモートRUNで復帰' : '本体スイッチがSTOP → RUNにする'}</td></tr>`);
      his.innerHTML = '<tr><th>時刻</th><th>操作履歴（新しい順）</th></tr>' + (ed.hist.slice(-12).reverse().map((x) => `<tr><td>${x.t}</td><td>${NAMES[x.ev]}</td></tr>`).join('') || '<tr><td colspan="2">履歴はありません</td></tr>');
    }
    requestAnimationFrame(upd);
  };
  win('PLC診断', h('div', { class: 'dg-body' }, h('div', { class: 'dg-cpu' }, h('b', {}, 'CPU'), led), h('div', { class: 'dg-r' }, cur, h('div', { class: 'dg-his' }, his), h('p', { class: 'note' }, 'ERR.が点灯・点滅したら、まずこの画面でエラーの内容と処置方法を見ます。実機ではエラーコードと発生時刻、エラー箇所のステップも表示されます。'))), { width: 640 });
  upd();
}

export async function onlineChange(ed) {
  const o = ed.online;
  if (!checkOnline(ed)) return;
  if (!o.plcProgram) { toast('先にPLC書込を行ってください', 'warn'); return; }
  if (!ed.convert(true)) { toast('変換エラーがあります', 'err'); return; }
  const i = await confirmBox('RUN中書込', 'PLCがRUNのまま、変更した回路を書き込みます。<br><br>⚠ 実機では、書き込んだ瞬間から新しい回路で動作します。<br>出力が急に変化しないか、<b>周囲の安全を確認</b>してから実行してください。', ['実行', 'キャンセル']);
  if (i !== 0) return;
  o.plcProgram = cloneProgram(ed.prog);
  o.plc.load(o.plcProgram);  // デバイス値は保持
  if (o.plcHasComments) o.plcComments = { ...(ed.prog.comments || {}) };
  ed.emit('onlineChange'); ed.emit('write');
  toast('RUN中書込が完了しました', 'ok');
}

// ---------- PLCバックアップ（一括読出）／リストア（一括書込） ----------
// 実機の「PLC読出」で対象に「デバイスメモリ」も含めるのと同じ考え方。
// 設定値（D）・生産数・ラッチ（停電保持）デバイスは、プログラムだけ保存しても戻らない。
const BK_KEY = 'plcBackups';
const pad2 = (n) => String(n).padStart(2, '0');
const stamp = (d = new Date()) => `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}_${pad2(d.getHours())}${pad2(d.getMinutes())}`;

// デバイスメモリを疎な形で取り出す（0以外のみ）
export function dumpDevices(plc, { word = true, bit = true, tc = true } = {}) {
  const m = plc.mem, out = {};
  const sparse = (arr, max) => { const o = {}; for (let i = 0; i < Math.min(arr.length, max); i++) if (arr[i]) o[i] = arr[i]; return o; };
  if (word) out.D = sparse(m.D, 4096);
  if (bit) { out.M = sparse(m.M, 8192); out.L = sparse(m.L, 8192); }
  if (tc) { out.TN = sparse(m.TN, 256); out.CN = sparse(m.CN, 256); out.CS = sparse(m.CS, 256); }
  return out;
}
export function loadDevices(plc, dev) {
  const m = plc.mem;
  for (const k of ['D', 'M', 'L', 'TN', 'CN', 'CS']) {
    if (!dev[k]) continue;
    m[k].fill(0);
    for (const i in dev[k]) m[k][+i] = dev[k][i];
  }
}
const countDev = (dev) => Object.values(dev || {}).reduce((a, o) => a + Object.keys(o).length, 0);

export const backups = {
  list() { return store.get(BK_KEY, []); },
  add(b) { const l = this.list(); l.unshift(b); store.set(BK_KEY, l.slice(0, 10)); },
  remove(i) { const l = this.list(); l.splice(i, 1); store.set(BK_KEY, l); },
};

function downloadJSON(obj, name) {
  const blob = new Blob([JSON.stringify(obj, null, 1)], { type: 'application/json' });
  const a = h('a', { href: URL.createObjectURL(blob), download: name });
  document.body.appendChild(a); a.click(); a.remove();
}

export async function backupPLC(ed) {
  const o = ed.online;
  if (!checkOnline(ed)) return;
  if (!o.plcProgram) { toast('PLCにプログラムが書き込まれていません', 'warn'); return; }
  const ck = (on) => h('input', { type: 'checkbox', checked: on });
  const cP = ck(true), cG = ck(true), cC = ck(true), cD = ck(true), cT = ck(true);
  const name = h('input', { value: 'CONV01', style: { width: '140px' } });
  const who = h('input', { value: '', placeholder: '氏名', style: { width: '120px' } });
  const why = h('select', {}, ...['定期バックアップ', 'プログラム変更前', 'プログラム変更後', 'CPU・バッテリ交換前', 'トラブル調査'].map((x) => h('option', {}, x)));
  const dl = ck(true);
  const body = h('div', { class: 'bk-dlg' },
    h('p', {}, 'PLC内のデータを読み出して、バックアップファイルを作ります。'),
    h('table', { class: 'tbl' },
      h('tr', {}, h('th', {}, ''), h('th', {}, 'データ名'), h('th', {}, '内容・なぜ必要か')),
      h('tr', {}, h('td', {}, cP), h('td', {}, 'パラメータ'), h('td', {}, 'I/O割付・ラッチ範囲・通信（IPアドレス）設定')),
      h('tr', {}, h('td', {}, cG), h('td', {}, 'プログラム'), h('td', {}, `MAIN ${countSteps(o.plcProgram)}ステップ`)),
      h('tr', {}, h('td', {}, cC), h('td', {}, 'デバイスコメント'), h('td', {}, o.plcHasComments ? 'PLC内に保存あり' : h('span', { class: 'warn' }, 'PLC内に保存なし（読み出せません）'))),
      h('tr', {}, h('td', {}, cD), h('td', {}, h('b', {}, 'デバイスメモリ（D・M・L）')), h('td', { html: '<b>設定値・生産数・レシピ</b>などの現在値。<br>プログラムには入っていないので、これを取らないと復旧できない！' })),
      h('tr', {}, h('td', {}, cT), h('td', {}, 'タイマ・カウンタ現在値'), h('td', {}, '積算タイマ・カウンタの途中経過'))),
    h('div', { class: 'form-row' }, h('label', {}, '設備番号'), name, h('span', { class: 'note' }, '英数字（ファイル名に使います）')),
    h('div', { class: 'form-row' }, h('label', {}, '作業者・理由'), who, why),
    h('label', { class: 'chk' }, dl, ' ファイルとしてダウンロードもする（共有フォルダ等に保管）'),
    h('p', { class: 'note' }, '💡 ファイル名は「設備番号_日付_時刻」にして、変更前・変更後の両方を残すのが鉄則です。'));
  const row = h('div', { class: 'btn-row' });
  body.appendChild(row);
  const w = win('PLCバックアップ（一括読出）', body, { modal: true, width: 600 });
  row.append(h('button', { class: 'btn primary', onclick: async () => {
    if (!cG.checked) { toast('プログラムは必ず含めてください', 'warn'); return; }
    w.close();
    await progressBar('PLC読出（バックアップ）', 1400, ['パラメータ 読出', 'プログラム(MAIN) 読出', 'デバイスコメント 読出', 'デバイスメモリ 読出']);
    const p = cloneProgram(o.plcProgram);
    p.comments = cC.checked && o.plcHasComments ? { ...o.plcComments } : {};
    const b = {
      format: 'plctrain-backup', version: 1,
      date: new Date().toISOString(), name: (name.value.trim().replace(/[^A-Za-z0-9_-]/g, '') || 'PLC'), who: who.value.trim(), why: why.value,
      cpu: 'CPUユニット（シミュレータ）', ip: PLC_IP,
      has: { param: cP.checked, program: true, comments: cC.checked && o.plcHasComments, devices: cD.checked, tc: cT.checked },
      program: p,
      devices: cD.checked || cT.checked ? dumpDevices(o.plc, { word: cD.checked, bit: cD.checked, tc: cT.checked }) : null,
    };
    b.file = `${b.name}_${stamp()}.plcbak.json`;
    backups.add(b);
    if (dl.checked) downloadJSON(b, b.file);
    ed.emit('backup');
    if (b.has.devices) ed.emit('backup:dev');
    if (b.has.devices && b.has.comments && b.has.param) ed.emit('backup:full');
    win('バックアップ完了', h('div', {},
      h('div', { class: 'ok-box', html: `✔ バックアップを作成しました<br><b>${b.file}</b>` }),
      h('ul', {},
        h('li', {}, `プログラム：${countSteps(p)}ステップ`),
        h('li', {}, `デバイスコメント：${b.has.comments ? Object.keys(p.comments).length + '件' : 'なし'}`),
        h('li', {}, `デバイスメモリ：${b.devices ? countDev(b.devices) + '点（0以外の値）' : h('span', { class: 'warn' }, '含まれていません')}`)),
      !b.has.devices ? h('div', { class: 'err-box' }, '⚠ デバイスメモリを含めていません。CPU交換やバッテリ切れで設定値が消えると、このファイルでは元に戻せません。') : null,
      h('p', { class: 'note' }, 'バックアップ一覧は「オンライン → PLCリストア」から確認できます。')), { width: 460 });
  } }, '実行'), h('button', { class: 'btn', onclick: () => w.close() }, 'キャンセル'));
}

export async function restorePLC(ed) {
  const o = ed.online;
  if (!checkOnline(ed)) return;
  let chosen = null;
  const listBox = h('div', { class: 'bk-list' });
  const detail = h('div', { class: 'bk-detail' });
  const cG = h('input', { type: 'checkbox', checked: true });
  const cC = h('input', { type: 'checkbox', checked: true });
  const cD = h('input', { type: 'checkbox', checked: true });
  const cE = h('input', { type: 'checkbox', checked: true });
  const pick = (b) => {
    chosen = b;
    listBox.querySelectorAll('.bk-item').forEach((x) => x.classList.toggle('cur', x._b === b));
    const d = new Date(b.date);
    detail.innerHTML = '';
    detail.append(
      h('div', {}, h('b', {}, b.file)),
      h('div', { class: 'note' }, `${d.toLocaleString()}　${b.who || ''} ${b.why || ''}`),
      h('div', {}, `プログラム ${countSteps(b.program)}ステップ／コメント ${b.has.comments ? 'あり' : 'なし'}／デバイスメモリ ${b.devices && b.has.devices ? countDev(b.devices) + '点' : 'なし'}`));
    cD.disabled = !(b.devices && (b.has.devices || b.has.tc));
    if (cD.disabled) cD.checked = false;
  };
  const renderList = () => {
    listBox.innerHTML = '';
    const l = backups.list();
    if (!l.length) listBox.appendChild(h('div', { class: 'note' }, 'バックアップがありません。先に「PLCバックアップ」を行うか、ファイルから開いてください。'));
    l.forEach((b) => {
      const it = h('div', { class: 'bk-item' }, h('span', {}, b.file), h('span', { class: 'bk-tags' }, b.has.devices ? '📦デバイス' : '', b.has.comments ? ' 💬コメント' : ''));
      it._b = b; it.onclick = () => pick(b);
      listBox.appendChild(it);
    });
  };
  const openFile = () => {
    const inp = h('input', { type: 'file', accept: '.json' });
    inp.onchange = async () => {
      try {
        const j = JSON.parse(await inp.files[0].text());
        if (j.format !== 'plctrain-backup' || !j.program) throw new Error('バックアップファイルではありません');
        backups.add(j); renderList(); pick(backups.list()[0]);
      } catch (err) { toast('開けませんでした: ' + err.message, 'err'); }
    };
    inp.click();
  };
  renderList();
  const body = h('div', { class: 'bk-dlg' },
    h('p', {}, '書き戻すバックアップを選択してください。'),
    listBox, h('button', { class: 'link', onclick: openFile }, '📂 ファイルから開く…'),
    detail,
    h('table', { class: 'tbl' },
      h('tr', {}, h('td', {}, cG), h('td', {}, 'パラメータ＋プログラム をPLCに書込')),
      h('tr', {}, h('td', {}, cC), h('td', {}, 'デバイスコメント をPLCに書込')),
      h('tr', {}, h('td', {}, cD), h('td', { html: '<b>デバイスメモリ</b>（設定値・生産数など）をPLCに書込' })),
      h('tr', {}, h('td', {}, cE), h('td', {}, 'エディタにも読み込む（以後の照合・モニタ用）'))),
    h('p', { class: 'note' }, '⚠ デバイスメモリを書き込むと、PLC内の現在値はバックアップ時点の値に置き換わります。稼働中の生産数などが戻ってしまわないか確認してから行います。'));
  const row = h('div', { class: 'btn-row' });
  body.appendChild(row);
  const w = win('PLCリストア（バックアップから書き戻し）', body, { modal: true, width: 580 });
  const l0 = backups.list(); if (l0.length) pick(l0[0]);
  row.append(h('button', { class: 'btn primary', onclick: async () => {
    if (!chosen) { toast('バックアップを選択してください', 'warn'); return; }
    if (!cG.checked && !cD.checked) { toast('書き込む対象を選んでください', 'warn'); return; }
    w.close();
    if (o.running()) {
      const a = await confirmBox('PLCリストア', 'PLCはRUN中です。リモートSTOPしてから書き込みますか？', ['リモートSTOPして書込', 'キャンセル']);
      if (a !== 0) return;
      o.remoteStop = true; ed.emit('remoteStop');
    }
    await progressBar('PLC書込（リストア）', 1400, ['パラメータ 書込', 'プログラム(MAIN) 書込', 'デバイスメモリ 書込']);
    const b = chosen;
    if (cG.checked) {
      const p = cloneProgram(b.program);
      if (!cC.checked) p.comments = {};
      o.setPlcProgram(p, cC.checked && b.has.comments);
      ed.emit('write'); ed.emit('restore');
    }
    if (cD.checked && b.devices) { loadDevices(o.plc, b.devices); ed.emit('restore:dev'); }
    if (cE.checked) { ed.snapshot(); ed.loadProgram(cloneProgram(b.program), { keepUndo: true }); }
    if (o.switchPos === 'RUN') {
      const c = await confirmBox('PLCリストア', 'リストアが完了しました。リモートRUNしますか？', ['はい（RUN）', 'いいえ']);
      if (c === 0) { o.remoteStop = false; ed.emit('remoteRun'); }
    } else toast('リストア完了。本体スイッチをRUNにすると運転を開始します', 'ok', 5000);
  } }, '書込実行'), h('button', { class: 'btn', onclick: () => w.close() }, 'キャンセル'));
}

// 訓練用：CPUユニット交換・バッテリ切れでPLCのメモリが消えた状態にする
export function simulateMemoryLoss(ed) {
  const o = ed.online;
  o.plcProgram = null; o.plcComments = null; o.plcHasComments = false;
  o.plc.load({ rows: [], comments: {} });
  o.plc.clearDevices(true);
  ed.emit('cpuReplace');
}
