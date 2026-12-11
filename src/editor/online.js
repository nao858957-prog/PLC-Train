// オンライン機能（接続先指定・PLC書込/読出/照合・リモート操作）とPLC本体の表示
import { h, toast, win, confirmBox, store } from '../ui.js';
import { PLC, cloneProgram, programsEqual, diffRows, countSteps } from '../plc/plc.js';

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
      rp, rr, re, this.sw, rst,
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

// ---------- 接続先指定 ----------
export function openConnDialog(ed) {
  const o = ed.online;
  const c = { ...o.conn };
  const usbR = h('input', { type: 'radio', name: 'iface', checked: c.iface === 'USB' });
  const ethR = h('input', { type: 'radio', name: 'iface', checked: c.iface === 'ETH' });
  const plcIp = h('input', { value: c.plcIp, class: 'ip' });
  const pcIp = h('input', { value: c.pcIp, class: 'ip' });
  const ethBox = h('div', { class: 'eth-box' },
    h('div', { class: 'form-row' }, h('label', {}, 'PLC側 IPアドレス'), plcIp),
    h('div', { class: 'form-row' }, h('label', {}, 'パソコン側 IPアドレス'), pcIp, h('span', { class: 'note' }, '（Windowsのネットワーク設定）')),
    h('div', { class: 'form-row' }, h('label', {}, 'サブネットマスク'), h('span', {}, '255.255.255.0')));
  const res = h('div', { class: 'conn-res' });
  const sync = () => { ethBox.classList.toggle('disabled', !ethR.checked); };
  usbR.onchange = ethR.onchange = sync; sync();
  const read = () => ({ iface: ethR.checked ? 'ETH' : 'USB', plcIp: plcIp.value.trim(), pcIp: pcIp.value.trim() });
  const test = () => {
    const nc = read();
    o.conn = { ...o.conn, ...nc, tested: false };
    let ok = false, why = [];
    if (nc.iface === 'USB') {
      ok = o.cable.usb;
      if (!ok) why = ['USBケーブルが接続されていない（PLC本体のUSBポートをクリックして接続）', 'USBドライバが未インストール', 'PLCの電源が入っていない'];
    } else {
      ok = o.cable.eth && o.ethOk(nc);
      if (!o.cable.eth) why.push('LANケーブルが接続されていない（PLC本体のLANポートをクリック）');
      if (nc.plcIp !== PLC_IP) why.push('PLC側IPアドレスが違う（CPUユニットに貼られたラベルを確認）');
      const seg = (s) => s.split('.').slice(0, 3).join('.');
      if (seg(nc.plcIp) !== seg(nc.pcIp)) why.push('パソコンとPLCのネットワークアドレス（IPの前3つ）が違う → PCのIPを同じセグメントに設定');
      if (nc.pcIp === nc.plcIp) why.push('パソコンとPLCのIPアドレスが重複している');
      if (!why.length && !ok) why.push('IPアドレスの書式が正しくない（0〜255の数字4つ）');
    }
    if (ok) {
      o.conn.tested = true;
      res.innerHTML = `<div class="ok-box">✔ ${nc.iface === 'USB' ? 'USB' : 'Ethernet（' + nc.plcIp + '）'} で CPUユニットに接続しました。</div>`;
      ed.emit('connTest:' + nc.iface);
    } else {
      res.innerHTML = `<div class="err-box">✖ PLCとの通信ができません。<br><b>考えられる原因：</b><ul>${why.map((w) => `<li>${w}</li>`).join('')}</ul></div>`;
      ed.emit('connFail:' + nc.iface);
    }
  };
  const body = h('div', { class: 'conn-dlg' },
    h('div', { class: 'conn-diagram' },
      h('div', { class: 'cd-box' }, '💻 パソコン側I/F', h('label', { class: 'chk' }, usbR, ' シリアル/USB'), h('label', { class: 'chk' }, ethR, ' Ethernetボード')),
      h('div', { class: 'cd-arrow' }, '⇄'),
      h('div', { class: 'cd-box' }, '🟫 PLC側I/F', h('div', {}, 'CPUユニット'))),
    ethBox,
    h('div', { class: 'btn-row' }, h('button', { class: 'btn', onclick: test }, '通信テスト'), h('button', { class: 'btn primary', onclick: () => { const nc = read(); if (nc.iface !== o.conn.iface || nc.plcIp !== o.conn.plcIp || nc.pcIp !== o.conn.pcIp) { o.conn = { ...o.conn, ...nc, tested: false }; } ed.emit('connSave'); w.close(); } }, 'OK')),
    res);
  const w = win('接続先指定 Connection', body, { width: 520 });
}

// ---------- PLC書込 ----------
async function progressBar(title, ms = 1200) {
  return new Promise((res) => {
    const bar = h('div', { class: 'pbar' }, h('div', { class: 'pbar-in' }));
    const w = win(title, h('div', {}, h('div', {}, '処理中...'), bar), { modal: true, width: 360 });
    const t0 = performance.now();
    const tick = () => {
      const p = Math.min(1, (performance.now() - t0) / ms);
      bar.firstChild.style.width = (p * 100) + '%';
      if (p < 1) requestAnimationFrame(tick); else { w.close(); res(); }
    };
    tick();
  });
}

function checkOnline(ed) {
  const o = ed.online;
  if (!o.conn.tested) { toast('接続先が設定されていません。<b>オンライン → 接続先指定</b>で通信テストを行ってください', 'err', 5000); return false; }
  if (!o.connectedNow()) { toast('PLCとの通信ができません（ケーブル・IP設定を確認）', 'err'); return false; }
  return true;
}

export async function writeToPLC(ed) {
  const o = ed.online;
  if (!checkOnline(ed)) return;
  if (ed.hasDirty()) {
    const i = await confirmBox('PLC書込', '未変換の回路があります。変換してから書き込みますか？', ['変換して続行', 'キャンセル']);
    if (i !== 0) return;
    if (!ed.convert()) return;
  }
  const cP = h('input', { type: 'checkbox', checked: true });
  const cG = h('input', { type: 'checkbox', checked: true });
  const cC = h('input', { type: 'checkbox', checked: true });
  const steps = countSteps(ed.prog);
  const body = h('div', {},
    h('p', {}, '書き込むデータを選択してください。'),
    h('table', { class: 'tbl' },
      h('tr', {}, h('th', {}, ''), h('th', {}, 'データ名'), h('th', {}, '内容')),
      h('tr', {}, h('td', {}, cP), h('td', {}, 'パラメータ'), h('td', {}, 'PLCシステム設定・I/O割付')),
      h('tr', {}, h('td', {}, cG), h('td', {}, 'プログラム MAIN'), h('td', {}, `${steps} ステップ`)),
      h('tr', {}, h('td', {}, cC), h('td', {}, 'デバイスコメント'), h('td', {}, 'コメントもPLCに保存（読出時に復元できる）'))),
  );
  const row = h('div', { class: 'btn-row' });
  body.appendChild(row);
  const w = win('オンラインデータ操作：PLC書込', body, { modal: true, width: 520 });
  row.append(h('button', { class: 'btn primary', onclick: async () => {
    if (!cG.checked) { toast('プログラムにチェックを入れてください', 'warn'); return; }
    w.close();
    if (o.running()) {
      const a = await confirmBox('PLC書込', 'PLCはRUN中です。<br>リモートSTOPを実行してから書き込みますか？<br><span class="note">※実機では、設備が停止して安全なことを確認してから行います。</span>', ['リモートSTOPして書込', 'キャンセル']);
      if (a !== 0) return;
      o.remoteStop = true;
      ed.emit('remoteStop');
    }
    if (!o.plcProgram && !cP.checked) { toast('初回はパラメータも書き込む必要があります', 'err'); return; }
    await progressBar('PLC書込中');
    o.setPlcProgram(ed.prog, cC.checked);
    ed.emit('write');
    if (cC.checked) ed.emit('writeComments');
    if (o.switchPos === 'RUN') {
      const b = await confirmBox('PLC書込', '書込が完了しました。<br>リモートRUNを実行しますか？', ['はい（RUN）', 'いいえ']);
      if (b === 0) { o.remoteStop = false; ed.emit('remoteRun'); }
    } else {
      toast('書込完了。PLC本体のスイッチが <b>STOP</b> です。RUNにすると運転を開始します', 'ok', 5000);
    }
  } }, '実行'), h('button', { class: 'btn', onclick: () => w.close() }, 'キャンセル'));
}

export async function readFromPLC(ed) {
  const o = ed.online;
  if (!checkOnline(ed)) return;
  if (!o.plcProgram) { toast('PLCにプログラムが書き込まれていません', 'warn'); return; }
  const i = await confirmBox('PLC読出', '編集中のプログラムは、PLC内のプログラムで<b>上書き</b>されます。<br>よろしいですか？', ['実行', 'キャンセル']);
  if (i !== 0) return;
  await progressBar('PLC読出中', 900);
  ed.snapshot();
  const p = cloneProgram(o.plcProgram);
  p.comments = o.plcHasComments ? { ...o.plcComments } : {};
  ed.loadProgram(p, { keepUndo: true });
  ed.emit('read');
  if (!o.plcHasComments) toast('PLCにデバイスコメントが書き込まれていなかったため、<b>コメントは読み出せませんでした</b>。<br>書込時はコメントも書き込むのがおすすめです', 'warn', 6000);
  else toast('PLC読出が完了しました', 'ok');
}

export async function verifyWithPLC(ed) {
  const o = ed.online;
  if (!checkOnline(ed)) return;
  if (!o.plcProgram) { toast('PLCにプログラムが書き込まれていません', 'warn'); return; }
  await progressBar('照合中', 600);
  ed.emit('verify');
  const same = programsEqual(o.plcProgram, ed.prog);
  ed.marks.clear();
  if (same) {
    win('照合結果', h('div', { class: 'ok-box' }, '✔ PLCとエディタのプログラムは一致しています。'), { width: 400 });
    return;
  }
  ed.emit('verifyMismatch');
  const d = diffRows(o.plcProgram, ed.prog);
  d.forEach((r) => ed.marks.add(r));
  win('照合結果', h('div', {},
    h('div', { class: 'err-box' }, `✖ 不一致があります（${d.length}行）。紫色の行が異なります。`),
    h('p', {}, `エディタ: ${countSteps(ed.prog)}ステップ ／ PLC: ${countSteps(o.plcProgram)}ステップ`),
    h('p', { class: 'note' }, '現場で誰かがプログラムを変更した可能性があります。どちらが最新か確認してから、PLC読出 または PLC書込 を行いましょう。')), { width: 460 });
}

export async function remoteOp(ed) {
  const o = ed.online;
  if (!checkOnline(ed)) return;
  const body = h('div', {},
    h('p', {}, `PLC状態：<b>${o.running() ? 'RUN' : 'STOP'}</b>（本体スイッチ：${o.switchPos}）`.replace(/<\/?b>/g, '')),
    h('p', { class: 'note' }, 'リモートRUNは本体スイッチがRUNのときのみ有効です。'));
  const row = h('div', { class: 'btn-row' });
  body.appendChild(row);
  const w = win('リモート操作', body, { width: 380 });
  row.append(
    h('button', { class: 'btn primary', onclick: () => { if (o.switchPos !== 'RUN') { toast('本体スイッチがSTOPのため、リモートRUNできません', 'err'); return; } if (!o.plcProgram) { toast('プログラムが書き込まれていません', 'err'); return; } o.remoteStop = false; ed.emit('remoteRun'); w.close(); } }, 'RUN'),
    h('button', { class: 'btn', onclick: () => { o.remoteStop = true; ed.emit('remoteStop'); w.close(); } }, 'STOP'));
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
    await progressBar('PLCから読出中（バックアップ）', 1400);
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
    await progressBar('PLC書込中（リストア）', 1400);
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
