// 第2〜6章：ラダーエディタを使うレッスン定義
import { newProgram } from '../plc/plc.js';
import { DEFAULT_COMMENTS } from '../sim/machine.js';
import { PROG_RUNLAMP, PROG_AUTO, PROG_AUTO_MODIFIED, PROG_TIMER, PROG_COUNT, PROG_BUG_STOP, PROG_SETTING, PROG_DOUBLE } from './programs.js';
import { simulateMemoryLoss } from '../editor/online.js';
import { h, toast } from '../ui.js';
import { runSpec, runMachine } from './tester.js';

const blank = () => { const p = newProgram(16); p.comments = { ...DEFAULT_COMMENTS }; return p; };
const dirtyAll = (p) => { p.rows.forEach((r) => { if (r.cells.some(Boolean)) r.dirty = true; }); return p; };

// 共通セットアップ
function online(ed, { connected = true, prog = null, run = true, faults = {}, editor = null } = {}) {
  const o = ed.online;
  if (connected) { o.cable.usb = true; o.conn = { ...o.conn, iface: 'USB', tested: true }; }
  if (prog) o.setPlcProgram(prog, true);
  o.switchPos = run ? 'RUN' : 'STOP';
  ed.wiring.setFaults(faults);
  ed.machine.reset();
  ed.loadProgram(editor || prog || blank());
}
const ev = (e) => (ed) => ed.events.has(e);

const IO_TABLE = `<table class="tbl io-tbl"><tr><th>入力</th><th>内容</th><th>出力</th><th>内容</th></tr>
<tr><td>X0</td><td>運転PB（a接点）</td><td>Y20</td><td>コンベア運転</td></tr>
<tr><td>X1</td><td>停止PB（<b>b接点</b>）</td><td>Y21</td><td>シリンダ前進SOL</td></tr>
<tr><td>X2</td><td>非常停止（<b>b接点</b>）</td><td>Y22</td><td>運転表示灯（緑）</td></tr>
<tr><td>X3</td><td>ワーク到着センサ</td><td>Y23</td><td>異常表示灯（赤）</td></tr>
<tr><td>X4</td><td>シリンダ前進端</td><td>Y24</td><td>ポンプ運転</td></tr>
<tr><td>X5</td><td>シリンダ後退端</td><td>Y25</td><td>ブザー</td></tr>
<tr><td>X6</td><td>インバータ異常</td><td></td><td></td></tr>
<tr><td>X7</td><td>ポンプ過負荷</td><td></td><td></td></tr>
<tr><td>X8</td><td>自動(ON)/手動(OFF)</td><td></td><td></td></tr>
<tr><td>X9</td><td>リセットPB</td><td></td><td></td></tr>
<tr><td>XA</td><td>ワーク投入センサ</td><td></td><td></td></tr></table>`;

const KEYS = `<table class="tbl keys"><tr><td><kbd>F5</kbd></td><td>a接点</td><td><kbd>Shift+F5</kbd></td><td>並列a接点(OR)</td></tr>
<tr><td><kbd>F6</kbd></td><td>b接点</td><td><kbd>Shift+F6</kbd></td><td>並列b接点</td></tr>
<tr><td><kbd>F7</kbd></td><td>コイル</td><td><kbd>F8</kbd></td><td>応用命令(SET/RST/MOV)</td></tr>
<tr><td><kbd>F9</kbd></td><td>横線</td><td><kbd>Shift+F9</kbd></td><td>縦線（カーソル左側）</td></tr>
<tr><td><kbd>F4</kbd></td><td>変換</td><td><kbd>F3</kbd></td><td>モニタ開始</td></tr>
<tr><td><kbd>F2</kbd></td><td>書込モード</td><td><kbd>Delete</kbd></td><td>削除</td></tr></table>
<p class="note">文字を打ち始めると「回路入力」が開きます（例：<code>ld x0</code> <code>out y20</code> <code>out t0 k30</code>）。</p>`;

export const EDITOR_LESSONS = [
  // ===================== 第2章 =====================
  {
    id: '2-1', ch: 2, title: 'PLCの構成とスキャン動作',
    intro: `<p>PLC（プログラマブルロジックコントローラ）は、<b>入力（スイッチ・センサ）</b>の状態を読み、<b>プログラム（ラダー）</b>で判断して、<b>出力（ランプ・リレー・電磁弁）</b>を動かす「装置の頭脳」です。</p>
<div class="figure scan"><div>①入力取込<br><small>X を読む</small></div><span>→</span><div>②演算<br><small>ラダーを上から下へ</small></div><span>→</span><div>③出力<br><small>Y を書き出す</small></div><span>↺</span></div>
<p>この①〜③を<b>数ms〜数十ms</b>ごとに延々と繰り返します（<b>スキャン</b>）。1回にかかる時間を<b>スキャンタイム</b>といいます。</p>
<h4>PLCシステムの構成</h4>
<ul><li><b>電源ユニット</b>：AC100〜240VをPLC内部用の電源に変換</li>
<li><b>CPUユニット</b>：プログラムを記憶・実行。RUN/STOPスイッチ、USB・Ethernetポートがある</li>
<li><b>入力ユニット</b>：DC24Vの信号をXとして取り込む（LEDでON/OFFが見える）</li>
<li><b>出力ユニット</b>：Yに応じて接点を閉じ、リレーやランプに電気を流す</li>
<li><b>パソコン（エンジニアリングツール）</b>：ラダーを作成し、ケーブル経由でPLCに<b>書込</b>む。動作中の様子を<b>モニタ</b>する</li></ul>
<p>右側の「PLC本体」「模擬装置」は、以降のレッスンで実際に操作します。まずは下のクイズに答えましょう。</p>`,
    setup: (ed) => online(ed, { connected: false, run: false }),
    quiz: [
      { q: 'PLCの1スキャンの正しい順序は？', opts: ['出力 → 演算 → 入力取込', '入力取込 → 演算 → 出力', '演算 → 入力取込 → 出力'], a: 1, exp: '入力をまとめて読み（入力リフレッシュ）、ラダーを上から順に実行し、最後に出力をまとめて書き出します。' },
      { q: 'ラダーを作成してPLCに書き込むのに使うのは？', opts: ['タッチパネル', 'パソコンのエンジニアリングツール', 'テスター'], a: 1, exp: '三菱ならGX Works2/3など。本シミュレーターはその操作感を模擬しています。' },
      { q: 'センサのON/OFFを、PLC本体で目で見て確認できる場所は？', opts: ['CPUのRUN LED', '入力ユニットのLED', '電源ユニットのLED'], a: 1, exp: '入力ユニットのLEDは「PLCが入力を受け取っているか」を示します。トラブル調査の第一歩です。' },
    ],
  },
  {
    id: '2-2', ch: 2, title: 'USBで接続する（接続先指定）',
    intro: `<p>パソコンとPLCをつなぐには、<b>①ケーブルを挿す</b> → <b>②接続先指定でI/Fを選ぶ</b> → <b>③通信テスト</b> の順で行います。</p>
<ol><li>右の「PLC本体」のCPUにある <b>USB</b> ポートをクリックしてケーブルを接続</li>
<li>メニュー <b>オンライン → 接続先指定</b>（ツールバーの「接続先」）を開く</li>
<li>パソコン側I/Fを <b>シリアル/USB</b> にして <b>通信テスト</b></li>
<li>成功したら <b>OK</b></li></ol>
<p class="note">💡 現場では「ドライバが入っていない」「ケーブルが充電専用」で接続できないことがよくあります。</p>`,
    setup: (ed) => { online(ed, { connected: false, run: false }); ed.online.cable.usb = false; ed.online.conn.tested = false; },
    tasks: [
      { t: 'PLCのUSBポートにケーブルを接続する', check: (ed) => ed.online.cable.usb },
      { t: '接続先指定で USB の通信テストに成功する', check: ev('connTest:USB') },
    ],
  },
  {
    id: '2-3', ch: 2, title: 'Ethernet（LAN）で接続する',
    intro: `<p>Ethernet接続は、離れた場所からでもつながる便利な方法ですが、<b>IPアドレスの設定</b>が必要です。</p>
<ul><li><b>PLC側IPアドレス</b>：CPUユニットのラベル（右の図）や、パラメータで確認します</li>
<li><b>パソコン側IPアドレス</b>：PLCと<b>前3つの数字が同じ</b>（同じネットワーク）で、<b>最後の数字が重複しない</b>ようにします</li></ul>
<p>例：PLC が <code>192.168.3.39</code> なら、PC は <code>192.168.3.10</code> など。（サブネットマスク 255.255.255.0 の場合）</p>
<ol><li>CPUの <b>LAN</b> ポートをクリックしてケーブル接続</li>
<li>接続先指定で <b>Ethernetボード</b> を選び、PLC側・PC側のIPを設定して通信テスト</li></ol>
<p class="note">⚠ 工場ネットワークに勝手にPCをつなぐと、IP重複で他の設備を止めることがあります。必ず管理者に確認しましょう。</p>`,
    setup: (ed) => { online(ed, { connected: false, run: false }); ed.online.cable.usb = false; ed.online.cable.eth = false; ed.online.conn = { iface: 'USB', pcIp: '192.168.1.10', plcIp: '192.168.3.250', tested: false }; },
    tasks: [
      { t: 'LANケーブルを接続する', check: (ed) => ed.online.cable.eth },
      { t: 'Ethernet の通信テストに成功する', check: ev('connTest:ETH') },
    ],
    quiz: [{ q: 'PLCのIPが 192.168.3.39 のとき、パソコンに設定してよいIPは？', opts: ['192.168.1.39', '192.168.3.39', '192.168.3.20'], a: 2, exp: '前3つ（192.168.3）が同じで、最後が重複しない 192.168.3.20 が正解です。' }],
  },
  {
    id: '2-4', ch: 2, title: '変換 → PLC書込 → RUN',
    intro: `<p>エディタに「運転灯を点ける」ラダーが入力されています（灰色の背景＝<b>未変換</b>）。</p>
<ol><li><kbd>F4</kbd>（変換）で回路をチェック・確定します。灰色が消えればOK</li>
<li><b>オンライン → PLC書込</b>（ツールバー「PLC書込」）を開き、<b>パラメータ+プログラム</b>にチェックが付いていることを確認して <b>実行</b></li>
<li>PLC本体のスイッチを <b>RUN</b> にします（クリックで切替）。RUN LEDが点灯</li>
<li>模擬装置の <b>運転</b> ボタンを押して、運転表示灯（緑）が点くことを確認</li></ol>
<p class="note">💡 RUNのまま書込もうとすると「リモートSTOPしますか？」と聞かれます。実機では<b>設備が止まって安全か</b>を必ず確認します。</p>
<h4>このラダーの読み方</h4>
<p><code>X0（運転）</code>を押すと <code>M0</code> がON。M0自身の接点が並列に入っているので、ボタンを離してもONを保ちます（<b>自己保持</b>）。<code>X1（停止）</code>を押すとX1がOFFになり、解除されます。</p>`,
    setup: (ed) => { online(ed, { connected: true, run: false, editor: dirtyAll(PROG_RUNLAMP()) }); ed.online.plcProgram = null; },
    tasks: [
      { t: 'F4で変換する', check: ev('convert') },
      { t: 'PLC書込を実行する', check: ev('write') },
      { t: 'PLCをRUNにする', check: (ed) => ed.online.running() },
      { t: '運転PBを押して運転表示灯（Y22）を点灯させる', check: ev('on:Y22') },
    ],
  },
  {
    id: '2-5', ch: 2, title: '照合とPLC読出（現場の最新はどれ？）',
    intro: `<p>あなたのPC内のプログラムは<b>半年前のもの</b>です。その間に、保全担当者が現場でプログラムを変更したかもしれません。</p>
<p><b>古いプログラムを書き込むと、現場の改造が消えて設備トラブルの原因になります。</b>これは本当によくある事故です。</p>
<ol><li><b>オンライン → PLC照合</b> で、PCとPLCの違いを確認（紫の行が不一致）</li>
<li><b>オンライン → PLC読出</b> で対象を確認して <b>実行</b>し、PLC内の最新プログラムをPCに取り込む</li>
<li><kbd>F3</kbd> でモニタを開始する（一致していないとモニタできません）</li></ol>
<p class="note">💡 鉄則：「触る前に、まず読出して保存（バックアップ）」。日付入りのファイル名で残しましょう。</p>`,
    setup: (ed) => online(ed, { connected: true, run: true, prog: PROG_AUTO_MODIFIED(), editor: PROG_AUTO() }),
    tasks: [
      { t: '照合して不一致を確認する', check: ev('verifyMismatch') },
      { t: 'PLC読出で最新を取り込む', check: ev('read') },
      { t: 'モニタを開始する（F3）', check: ev('monitor') },
    ],
    quiz: [{ q: '既設設備のプログラムを修正するとき、最初にやるべきことは？', opts: ['手元のファイルを修正してすぐ書込', 'PLC読出してバックアップを取る', 'PLCをリセットする'], a: 1, exp: '現場のPLCが「正」です。必ず読出→保存してから作業します。' }],
  },

  {
    id: '2-6', ch: 2, title: 'PLCのバックアップと復元（デバイスデータも取る）',
    intro: `<p>この装置は、現場で<b>ロット数（D10）</b>を設定して運転しています。D10の値はプログラムの中には書かれておらず、<b>PLCのデバイスメモリにだけ</b>入っています。</p>
<table class="tbl"><tr><th>データ</th><th>中身</th><th>プログラム読出だけで戻る？</th></tr>
<tr><td>パラメータ</td><td>I/O割付・ラッチ範囲・IPアドレス</td><td>△（対象に含めれば）</td></tr>
<tr><td>プログラム</td><td>ラダー回路</td><td>○</td></tr>
<tr><td>デバイスコメント</td><td>X0「運転PB」などの説明</td><td>△ PLCに書いてあれば</td></tr>
<tr><td><b>デバイスメモリ</b></td><td><b>設定値・生産数・レシピ・補正値</b></td><td><b style="color:#d93025">×（別に取らないと消える）</b></td></tr></table>
<h4>バックアップの手順（現場の鉄則）</h4>
<ol><li>接続して <b>オンライン → PLCバックアップ</b>（ツールバー「ﾊﾞｯｸｱｯﾌﾟ」）</li>
<li>対象：<b>パラメータ・プログラム・コメント・デバイスメモリ</b>すべてにチェック</li>
<li>ファイル名は <b>設備番号_日付_時刻</b>。変更前と変更後の両方を残す</li>
<li>共有フォルダなど、<b>PC以外の場所</b>にも保管する</li></ol>
<p>バックアップが取れたら、下のボタンで<b>「CPUユニット交換（メモリ消去）」</b>を起こしてみましょう。その後 <b>オンライン → PLCリストア</b>（「ﾘｽﾄｱ」）で復旧します。</p>
<p class="note">💡 デバイスメモリは<b>運転中も変わり続けます</b>（生産数など）。いつの値か分かるよう、日時を必ず記録します。リストアすると生産数もバックアップ時点に戻るので注意。</p>`,
    setup: (ed) => {
      online(ed, { connected: true, run: true, prog: PROG_SETTING(), editor: blank() });
      ed.online.plc.setWord('D10', 500); ed.online.plc.setWord('D100', 123);
      ed.listeners.push((e) => { if (e === 'cpuReplace' || e === 'restore:dev') ed.events.delete('on:Y20'); });
    },
    extra: (body, ed) => {
      const b = h('button', { class: 'btn danger' }, '⚠ CPUユニット交換（メモリ消去）を発生させる');
      b.onclick = () => {
        if (!ed.events.has('backup')) { toast('先にバックアップを取りましょう！（取らずに交換すると復旧できません）', 'warn', 5000); return; }
        simulateMemoryLoss(ed);
        toast('CPUユニットを新品に交換しました。<b>プログラムも設定値も空</b>です（ERROR点滅）', 'err', 6000);
      };
      body.appendChild(h('div', { class: 'fix-box' }, b));
    },
    tasks: [
      { t: 'デバイス一括モニタで D10（ロット数設定）の値を確認する', check: ev('devmon') },
      { t: 'PLCバックアップ：パラメータ・プログラム・コメント・デバイスメモリをすべて含めて保存', check: ev('backup:full') },
      { t: '「CPUユニット交換」を発生させる', check: ev('cpuReplace') },
      { t: 'PLCリストアで、デバイスメモリも含めて書き戻す', check: (ed) => ed.events.has('restore:dev') && ed.online.hasProgram() && ed.online.plc.getWord('D10') === 500 },
      { t: '運転PBを押して、コンベアが動くことを確認する', check: (ed) => ed.events.has('cpuReplace') && ed.events.has('restore:dev') && ed.events.has('on:Y20') },
    ],
    quiz: [
      { q: 'プログラムだけを書き戻したら、コンベアが動かない。D10を見ると0だった。原因は？', opts: ['プログラムのバグ', 'ロット数設定（デバイスメモリ）がバックアップ・復元されていない', 'PLCの故障'], a: 1, exp: 'D10=0 なので「生産数≧ロット数」が最初から成立し、ロット完了扱いでコンベアが止まっています。設定値はデバイスメモリにしかありません。' },
      { q: 'バックアップのタイミングとして適切でないものは？', opts: ['プログラム変更の前と後', 'CPU・バッテリ交換の前', 'トラブルで設備が止まってから初めて取る'], a: 2, exp: '止まってからでは、正常時のデータが残っていないことがあります。定期的に、そして変更の前後に取ります。' },
    ],
  },

  // ===================== 第3章 =====================
  {
    id: '3-1', ch: 3, title: '回路モニタの見方',
    intro: `<p>PLCには装置の自動運転プログラムが書き込まれ、RUNしています。<kbd>F3</kbd> でモニタを開始しましょう。</p>
<ul><li><b style="color:#1e5bff">青く塗られた接点</b>＝<b>導通している</b>（電気が流れる状態）</li>
<li><b style="color:#1e5bff">青いコイル</b>＝ONしている</li>
<li>a接点：デバイスがONで青　／　<b>b接点：デバイスがOFFで青</b></li></ul>
<p>停止PB <code>X1</code> は<b>b接点配線</b>（押していないときに電気が流れる）なので、何もしなくてもX1はONです。だからラダーでは<b>a接点</b>で書きます。非常停止X2も同じです。</p>
<p>運転ボタンを押して、M0 → Y22 → Y20 と青くなっていく様子、ワークが来るとX3 → M10 → Y21 と動いていく様子を観察しましょう。</p>`,
    setup: (ed) => online(ed, { connected: true, run: true, prog: PROG_AUTO() }),
    tasks: [
      { t: 'モニタを開始する（F3）', check: ev('monitor') },
      { t: '運転PBを押して運転状態にする（Y22 ON）', check: ev('on:Y22') },
      { t: 'シリンダが前進するところを見る（Y21 ON）', check: ev('on:Y21') },
    ],
    quiz: [
      { q: 'モニタで、停止PB X1 の a接点が「何もしていないのに青い」理由は？', opts: ['故障している', '停止PBがb接点配線で、押していないときX1がONだから', 'モニタの表示ミス'], a: 1, exp: '安全のため、停止・非常停止は「断線したら止まる」b接点配線にします。' },
      { q: 'b接点（┤/├）が青く表示されるのはどんなとき？', opts: ['そのデバイスがONのとき', 'そのデバイスがOFFのとき', '常に青'], a: 1, exp: 'b接点は「OFFのとき導通」。モニタは導通状態を青で表示します。' },
    ],
  },
  {
    id: '3-2', ch: 3, title: 'タイマの現在値を読む',
    intro: `<p>「運転PBを押すと、<b>3秒間ブザーで起動予告</b>してからコンベアが動く」プログラムです。</p>
<p><code>OUT T0 K30</code> は100ms（0.1秒）タイマで、<b>K30 = 30 × 0.1秒 = 3秒</b>。コイルがONしている間カウントアップし、設定値に達するとT0の接点がONします。コイルがOFFになると0に戻ります。</p>
<p>モニタ中、タイマのコイルの下に<b>現在値</b>（オレンジの数字）が表示されます。</p>
<p class="note">💡 設備が「待ち」で止まっているとき、タイマの現在値が増えているか／止まっているかで、どこで待っているか分かります。</p>`,
    setup: (ed) => online(ed, { connected: true, run: true, prog: PROG_TIMER() }),
    tasks: [
      { t: 'モニタを開始する', check: ev('monitor') },
      { t: '運転PBを押してブザー（Y25）→コンベア（Y20）の順に動くのを確認', check: (ed) => ed.events.has('on:Y25') && ed.events.has('on:Y20') },
    ],
    quiz: [
      { q: 'OUT T0 K50 （100msタイマ）は何秒？', opts: ['0.5秒', '5秒', '50秒'], a: 1, exp: '50 × 0.1秒 = 5秒です。' },
      { q: 'タイマのコイルが途中でOFFになると現在値は？', opts: ['そのまま保持', '0に戻る', '設定値になる'], a: 1, exp: '通常のタイマはOFFで0クリア。保持したいときは積算タイマ（ST）を使います。' },
    ],
  },
  {
    id: '3-3', ch: 3, title: 'デバイス一括モニタ',
    intro: `<p>ラダー画面では見えないデバイスの値も、<b>デバッグ → デバイス一括モニタ</b>（ツールバー ▦）でまとめて確認できます。</p>
<ul><li>先頭デバイスに <code>X0</code> と入れると、X0〜の入力が一覧（1=ON）</li>
<li><code>D0</code> と入れると、データレジスタ（数値）の一覧</li></ul>
<p>このプログラムは、<b>運転PB（X0）でコンベアが回り</b>、投入したワークが入口の投入センサ（XA）を通るたびに <code>D0</code> を+1します。D0が3以上で異常灯（Y23）が点き、リセットPB（X9）で0に戻ります。また <code>D10</code> には機種番号123が入っています。</p>`,
    setup: (ed) => online(ed, { connected: true, run: true, prog: PROG_COUNT() }),
    tasks: [
      { t: 'デバイス一括モニタを開く', check: ev('devmon') },
      { t: '運転PBを押してコンベアを回し、ワークを3個以上流してY23を点灯させる', check: ev('on:Y23') },
    ],
    quizInput: [{ q: 'デバイス一括モニタで D10 の値を調べて入力してください', a: '123', exp: 'D10 には MOV K123 D10 で 123 が入っています。' }],
  },
  {
    id: '3-4', ch: 3, title: '現在値変更（と、その危険）',
    intro: `<p><b>現在値変更</b>を使うと、PLC内のデバイスを強制的にON/OFFしたり、数値を書き換えたりできます。デバッグに便利ですが、<b>実機では設備が突然動く</b>ので最も注意が必要な操作です。</p>
<ol><li>モニタ中に、ラダー上の <code>M20</code> を <b>Shift＋ダブルクリック</b>（または デバッグ→現在値変更）で ON にする → ブザー（Y25）が鳴る</li>
<li>次に <code>X3</code>（センサ入力）を現在値変更でONしてみる → すぐOFFに戻るのを確認</li></ol>
<p>X（入力）は毎スキャン、入力ユニットの実際の状態で上書きされるため、現在値変更は効きません。入力を変えたいときは<b>実際のセンサ・スイッチを操作</b>します。</p>`,
    setup: (ed) => online(ed, { connected: true, run: true, prog: PROG_COUNT() }),
    tasks: [
      { t: 'モニタを開始する', check: ev('monitor') },
      { t: 'M20 を現在値変更でONにする（ブザーが鳴る）', check: (ed) => ed.events.has('curChange:M20') && ed.events.has('on:Y25') },
      { t: 'X3 を現在値変更してみる', check: ev('curChange:X3') },
    ],
    quiz: [{ q: '実機で現在値変更をする前に必ずすることは？', opts: ['PLCをリセットする', '設備の周囲に人がいないか・動いても安全か確認する', 'コメントを書く'], a: 1, exp: '現在値変更でシリンダやモータが突然動き、挟まれ事故になることがあります。声掛け・安全確認を徹底。' }],
  },

  // ===================== 第4章 =====================
  {
    id: '4-1', ch: 4, title: 'a接点・b接点とコイル',
    intro: `<p>いよいよラダーを書きます。下の仕様を作ってください。</p>
<div class="spec"><b>仕様</b><ol><li>運転PB（X0）を<b>押している間だけ</b>、運転表示灯（Y22）が点く</li>
<li>停止PB（X1）を<b>押している間だけ</b>、異常表示灯（Y23）が点く</li></ol></div>
<p>ヒント：停止PBはb接点配線なので、<b>押すとX1がOFF</b>になります。「X1がOFFのときON」はラダーでは <b>b接点</b>（<kbd>F6</kbd>）です。</p>
${KEYS}
<p>書けたら <kbd>F4</kbd>で変換 → 下の<b>「自動判定」</b>。PLCに書き込んで模擬装置で試すのもおすすめです。</p>`,
    setup: (ed) => online(ed, { connected: true, run: true, editor: blank() }),
    spec: [
      { note: '初期状態', expect: { Y22: 0, Y23: 0 } },
      { set: { X0: 1 }, expect: { Y22: 1 }, msg: '運転PBを押している' },
      { set: { X0: 0 }, expect: { Y22: 0 }, msg: '離したら消える' },
      { set: { X1: 0 }, expect: { Y23: 1 }, msg: '停止PBを押している（X1=OFF）' },
      { set: { X1: 1 }, expect: { Y23: 0 }, msg: '離したら消える' },
    ],
    answer: '<pre>X0 ──┤ ├────────( Y22 )\nX1 ──┤/├────────( Y23 )</pre>',
  },
  {
    id: '4-2', ch: 4, title: '自己保持回路',
    intro: `<p>押しボタンは押している間しかONしません。「押したら<b>ONし続ける</b>」には<b>自己保持回路</b>を使います。</p>
<pre class="ladder-ex">   X0      X1     X2
──┤ ├──┬──┤ ├────┤ ├───( M0 )
   M0  │
──┤ ├──┘</pre>
<div class="spec"><b>仕様</b><ol><li>運転PB（X0）を押すと、運転表示灯（Y22）が点灯し続ける</li>
<li>停止PB（X1）または非常停止（X2）で消灯する</li></ol></div>
<p>並列接点の入れ方：X0 の下の行にカーソルを置き <kbd>Shift+F5</kbd> で M0 を入力すると、右側に縦線が自動で引かれます。</p>
<p class="note">💡 停止条件（X1, X2）を自己保持の<b>外側</b>（並列部分より右）に置くのがポイント。停止優先になります。</p>`,
    setup: (ed) => online(ed, { connected: true, run: true, editor: blank() }),
    spec: [
      { expect: { Y22: 0 } },
      { press: 'X0', expect: { Y22: 1 }, msg: 'ボタンを離しても点灯し続ける' },
      { wait: 500, expect: { Y22: 1 } },
      { set: { X1: 0 }, expect: { Y22: 0 }, msg: '停止PBで消灯' },
      { set: { X1: 1 }, wait: 200, expect: { Y22: 0 }, msg: '停止PBを離しても消灯のまま' },
      { press: 'X0', expect: { Y22: 1 } },
      { set: { X2: 0 }, expect: { Y22: 0 }, msg: '非常停止で消灯' },
    ],
    answer: '<pre>X0   X1   X2\n┤ ├┬┤ ├──┤ ├──( Y22 )\nY22│\n┤ ├┘</pre>（M0を経由してもOK）',
  },
  {
    id: '4-3', ch: 4, title: 'インターロック',
    intro: `<p><b>インターロック</b>とは「この条件がそろわないと動かさない」という安全・機械保護の仕組みです。</p>
<div class="spec"><b>仕様</b><ol><li>運転PB（X0）で運転状態（M0）を自己保持。停止PB（X1）・非常停止（X2）で解除。運転表示灯Y22 = M0</li>
<li>コンベア（Y20）は、<b>運転中 かつ シリンダが後退端（X5）にあるときだけ</b>動く</li>
<li>手動モード（<b>X8がOFF</b>）のとき、リセットPB（X9）を押している間シリンダ前進（Y21）。ただし<b>コンベア運転中（Y20 ON）は前進禁止</b></li></ol></div>
<p class="note">💡 シリンダが出たままコンベアを流すとワークが衝突します。こうした「機械どうしの干渉」を防ぐのがインターロックです。</p>`,
    setup: (ed) => online(ed, { connected: true, run: true, editor: blank() }),
    spec: [
      { press: 'X0', expect: { Y22: 1, Y20: 1 }, msg: '運転中・後退端あり→コンベア運転' },
      { set: { X5: 0 }, expect: { Y20: 0 }, msg: '後退端がOFF→コンベア停止' },
      { set: { X5: 1 }, expect: { Y20: 1 } },
      { set: { X8: 0, X9: 1 }, expect: { Y21: 0 }, msg: 'コンベア運転中は手動前進禁止' },
      { set: { X9: 0, X1: 0 }, expect: { Y20: 0, Y22: 0 }, msg: '停止' },
      { set: { X1: 1, X9: 1 }, expect: { Y21: 1 }, msg: '手動・コンベア停止中→前進' },
      { set: { X9: 0 }, expect: { Y21: 0 } },
      { set: { X8: 1, X9: 1 }, expect: { Y21: 0 }, msg: '自動モードでは手動前進しない' },
    ],
    answer: '<pre>X0   X1  X2\n┤ ├┬┤ ├┤ ├──( M0 )\nM0 │\n┤ ├┘\nM0 ──────( Y22 )\nM0  X5 ──( Y20 )\nX8  X9  Y20\n┤/├┤ ├┤/├─( Y21 )</pre>',
  },
  {
    id: '4-4', ch: 4, title: 'タイマ（起動予告）',
    intro: `<div class="spec"><b>仕様</b><ol><li>運転PB（X0）で運転状態を自己保持（停止X1・非常停止X2で解除）</li>
<li>運転開始から<b>3秒間</b>ブザー（Y25）を鳴らす（起動予告）</li>
<li>3秒後にブザーを止め、コンベア（Y20）を運転する</li></ol></div>
<p>タイマの入力：<kbd>F7</kbd> で <code>T0 K30</code> と入力（100ms×30=3秒）。T0の接点は <kbd>F5</kbd>/<kbd>F6</kbd> で <code>T0</code>。</p>
<p class="note">💡 起動予告は、設備が急に動いて人が巻き込まれないための実際によく使う安全回路です。</p>`,
    setup: (ed) => online(ed, { connected: true, run: true, editor: blank() }),
    spec: [
      { press: 'X0', expect: { Y25: 1, Y20: 0 }, msg: '起動予告中' },
      { wait: 2600, expect: { Y25: 1, Y20: 0 }, msg: '約2.8秒：まだ予告中' },
      { wait: 400, expect: { Y25: 0, Y20: 1 }, msg: '3秒経過：コンベア運転' },
      { set: { X1: 0 }, expect: { Y20: 0, Y25: 0 }, msg: '停止' },
      { set: { X1: 1 }, wait: 3500, expect: { Y20: 0 }, msg: '停止後は動かない' },
    ],
    answer: '<pre>X0  X1  X2\n┤ ├┬┤ ├┤ ├──( M0 )\nM0│\n┤ ├┘\nM0 ─────( T0 K30 )\nM0  T0\n┤ ├┤/├──( Y25 )\nT0 ─────( Y20 )</pre>',
  },
  {
    id: '4-5', ch: 4, title: 'カウンタ',
    intro: `<div class="spec"><b>仕様</b><ol><li>ワーク投入センサ（XA）がONするたびに数える</li>
<li><b>5個</b>数えたら異常表示灯（Y23）を点灯（ロット完了の合図）</li>
<li>リセットPB（X9）でカウントを0に戻し、Y23を消灯</li></ol></div>
<p>カウンタ：<kbd>F7</kbd> で <code>C0 K5</code>。入力がOFF→ONになった瞬間に+1されます。リセットは <kbd>F8</kbd> で <code>RST C0</code>。</p>`,
    setup: (ed) => online(ed, { connected: true, run: true, editor: blank() }),
    spec: [
      { pulse: 'XA', n: 4, expect: { Y23: 0 }, msg: '4個ではまだ' },
      { pulse: 'XA', n: 1, expect: { Y23: 1 }, msg: '5個でON' },
      { press: 'X9', expect: { Y23: 0 }, msg: 'リセットで消灯' },
      { pulse: 'XA', n: 4, expect: { Y23: 0 }, msg: '最初から数え直し' },
      { pulse: 'XA', n: 1, expect: { Y23: 1 } },
    ],
    answer: '<pre>XA ─────( C0 K5 )\nC0 ─────( Y23 )\nX9 ─────[RST C0]</pre>',
  },
  {
    id: '4-6', ch: 4, title: 'SET/RST とデータ（MOV・比較）',
    intro: `<p>自己保持の代わりに <b>SET / RST</b> 命令でもONを保持できます。また D（データレジスタ）で数値を扱えます。</p>
<div class="spec"><b>仕様</b><ol><li>運転PB（X0）で <code>SET Y22</code>、停止PB（X1がOFF）で <code>RST Y22</code></li>
<li>投入センサ（XA）の<b>立上り</b>で <code>D0</code> を+1（<code>INCP D0</code>）</li>
<li><code>D0 が 3 以上</code>で Y23 点灯（比較接点 <code>LD&gt;= D0 K3</code>）</li>
<li>リセットPB（X9）で <code>MOV K0 D0</code></li></ol></div>
<p class="note">💡 SET/RSTは便利ですが、使いすぎると「どこでONしてどこでOFFするか」追いにくくなります。チームのルールに従いましょう。</p>`,
    setup: (ed) => online(ed, { connected: true, run: true, editor: blank() }),
    spec: [
      { press: 'X0', expect: { Y22: 1 }, msg: 'SET' },
      { set: { X1: 0 }, expect: { Y22: 0 }, msg: 'RST' },
      { set: { X1: 1 } },
      { pulse: 'XA', n: 2, expect: { Y23: 0 }, expectWord: { D0: 2 } },
      { pulse: 'XA', n: 1, expect: { Y23: 1 }, expectWord: { D0: 3 } },
      { press: 'X9', expect: { Y23: 0 }, expectWord: { D0: 0 } },
    ],
    answer: '<pre>X0 ──────[SET Y22]\nX1 ┤/├───[RST Y22]\nXA ┤↑├───[INCP D0]\n[>= D0 K3]──( Y23 )\nX9 ──────[MOV K0 D0]</pre>',
  },

  // ===================== 第5章 =====================
  {
    id: '5-1', ch: 5, title: 'トラブル①「運転ボタンが効かない」',
    intro: `<p><b>現象：</b>オペレータから「運転ボタンを押しても動かない」と連絡がありました。プログラムは昨日まで正常に動いていたものです。</p>
<h4>調査の基本手順</h4><ol><li>現象を自分の目で確認する（運転PBを押してみる）</li>
<li>動かない出力（ここではM0→Y22）を探し、<b>ONする条件の接点を左から順にモニタで確認</b></li>
<li>青くならない接点＝条件が成立していない箇所。そのデバイスの<b>実物（スイッチ・配線）</b>を確認</li></ol>
<p class="note">💡「プログラムが昨日まで動いていた」なら、まず疑うのは<b>ハードウェア（センサ・スイッチ・配線）</b>です。</p>`,
    setup: (ed) => online(ed, { connected: true, run: true, prog: PROG_AUTO(), faults: { stopWireBreak: true } }),
    tasks: [{ t: 'モニタを開始して原因を調べる', check: ev('monitor') }],
    quiz: [{ q: '原因として最も可能性が高いのは？', opts: ['運転PB（X0）の故障', '停止PB（X1）回路の断線・接触不良', '出力ユニットの故障', 'プログラムのバグ'], a: 1, exp: 'モニタで、X0は押すと青くなるのに、ふだん青いはずのX1が青くない＝X1がOFFのまま。停止PBはb接点配線なので、断線すると「常に停止」状態になります（安全側に止まる設計）。' }],
  },
  {
    id: '5-2', ch: 5, title: 'トラブル②「ワークが流れて落ちる」',
    intro: `<p><b>現象：</b>コンベアは動いているが、ワークが押し出されずに端から流出してしまう。</p>
<p>運転して、ワークがセンサ位置を通るときの <b>X3</b> をモニタで見てみましょう。模擬装置のセンサの<b>動作表示灯（橙）</b>も確認します。</p>`,
    setup: (ed) => online(ed, { connected: true, run: true, prog: PROG_AUTO(), faults: { ph1Dirty: true } }),
    tasks: [{ t: 'モニタを開始する', check: ev('monitor') }, { t: '運転状態にする', check: ev('on:Y22') }],
    quiz: [{ q: '原因として最も可能性が高いのは？', opts: ['シリンダのエア圧不足', '到着センサPH1（X3）がワークを検出していない', 'コンベアの速度が速すぎる', 'タイマの設定ミス'], a: 1, exp: 'ワークが通過してもX3が青くならず、センサの表示灯も点かない → センサ側の問題（レンズ汚れ・光軸ズレ・感度）。清掃・調整で直ることが多いです。' }],
  },
  {
    id: '5-3', ch: 5, title: 'トラブル③「1個押したら止まったまま」',
    intro: `<p><b>現象：</b>ワークを1個押し出したあと、シリンダは戻ったのにコンベアが再起動しない。</p>
<p>コンベア（Y20）の条件と、押出し工程（M10, M11）の状態をモニタで確認しましょう。どの接点が「待ち」になっているでしょうか？</p>`,
    setup: (ed) => online(ed, { connected: true, run: true, prog: PROG_AUTO(), faults: { sw5Shift: true } }),
    tasks: [{ t: 'モニタを開始する', check: ev('monitor') }, { t: 'シリンダ前進まで動かす', check: ev('on:Y21') }],
    quiz: [{ q: '原因として最も可能性が高いのは？', opts: ['到着センサの故障', '後退端オートスイッチ（X5）の位置ズレ', '電磁弁の故障', 'インバータ異常'], a: 1, exp: 'シリンダは戻っているのにX5がONしないため、M10がリセットされず、コンベアの条件（X5）も成立しません。オートスイッチはネジが緩んで位置がズレやすい部品です。' }],
  },
  {
    id: '5-4', ch: 5, title: 'トラブル④「出力は出ているのに動かない」',
    intro: `<p><b>現象：</b>運転表示灯は点くが、コンベアが動かない。</p>
<p>モニタでY20のコイルを見て、出力ユニットのLED（Y20）も確認しましょう。</p>
<p class="note">💡 「PLCの出力がONしているのに動かない」→ 原因は<b>出力より先（ハード側）</b>：出力ユニット・ヒューズ・中継リレー・インバータ・モータ・機械。第1章の知識で、制御盤の中を調べることになります。</p>`,
    setup: (ed) => online(ed, { connected: true, run: true, prog: PROG_AUTO(), faults: { cr1Fail: true } }),
    tasks: [{ t: 'モニタを開始する', check: ev('monitor') }, { t: '運転状態にする', check: ev('on:Y22') }],
    quiz: [{ q: '次に調べるべきところは？', opts: ['ラダープログラム', 'Y20の先の中継リレーCR1・インバータまわり', '運転押ボタン', '到着センサ'], a: 1, exp: 'Y20がONしているのでプログラムは正しく動いています。出力の先＝中継リレーのLED・コイル電圧、インバータの運転指令（STF）を確認します（第1章トラブル演習で練習できます）。' }],
  },
  {
    id: '5-5', ch: 5, title: 'トラブル⑤「新しいプログラムで運転できない」',
    intro: `<p><b>現象：</b>新しく作ったプログラムで「運転ボタンを押しても運転できない」。ハードは正常です。</p>
<p>モニタで原因を見つけ、プログラムを修正してPLCに書き込み、動作を確認してください。</p>
<div class="spec"><b>正しい仕様</b>：運転PB（X0）で自己保持、停止PB（X1）・非常停止（X2）で停止。運転灯Y22。運転中かつ後退端（X5）でコンベアY20。</div>
<p class="note">💡 修正後は <kbd>F4</kbd>変換 → PLC書込（またはRUN中書込 <kbd>Shift+Alt+F4</kbd>）→ 動作確認。</p>`,
    setup: (ed) => online(ed, { connected: true, run: true, prog: PROG_BUG_STOP() }),
    tasks: [{ t: 'モニタで原因を確認する', check: ev('monitor') }, { t: '修正版をPLCに書き込む', check: ev('write') }, { t: '運転灯を点灯させる（実機確認）', check: (ed) => ed.events.has('write') && ed.online.running() && ed.online.plc.getBit('Y22') } ],
    spec: [
      { press: 'X0', expect: { Y22: 1, Y20: 1 } },
      { set: { X1: 0 }, expect: { Y22: 0, Y20: 0 } },
      { set: { X1: 1 }, wait: 200, expect: { Y22: 0 } },
    ],
  },
  {
    id: '5-6', ch: 5, title: 'デバイス検索で原因を追う',
    intro: `<p>大きなプログラムでは、目で探すのは大変です。<b>検索 → デバイス検索（Ctrl+F）</b>や<b>クロスリファレンス</b>で、デバイスの使用箇所に飛べます。</p>
<p><b>問題：</b>シリンダ前進（Y21）がONするための条件を調べましょう。まず Y21 を検索し、そのコイルの左側の接点を確認します。次に、その接点（M10など）がどこでONするかをさらに検索…と<b>さかのぼる</b>のが原因追跡の基本です。</p>`,
    setup: (ed) => online(ed, { connected: true, run: true, prog: PROG_AUTO() }),
    tasks: [{ t: 'Y21 を検索する', check: ev('search:Y21') }, { t: 'M10 を検索する（さかのぼり）', check: ev('search:M10') }],
    quiz: [{ q: 'M10（押出し工程中）がSETされる条件は？', opts: ['運転中(M0) かつ 到着センサX3の立上り', '前進端X4がON', 'リセットPB X9'], a: 0, exp: 'M0 と X3の立上り（┤↑├）でSET M10。前進完了(M11)と後退端X5でRSTされます。' }],
  },

  {
    id: '5-7', ch: 5, title: 'トラブル⑥「寸動を追加したら自動で動かない」',
    intro: `<p><b>現象：</b>手動の寸動（X8を手動にしてX9を押す間だけコンベア運転）を追加したら、<b>自動運転でコンベアが動かなくなりました</b>。運転灯Y22は点いています。</p>
<p><kbd>F3</kbd> でモニタし、<b>Y20がONしない理由</b>を自分で考えてから、下の解説を開いてください。</p>
<details class="info-more"><summary>🔍 原因の見当がついたら：解説と直し方</summary><h4>なぜ起きるか</h4><p>PLCは上から順に演算し、<b>最後に書いた結果だけ</b>を出力します。後ろの行のY20がOFFなら、前の行のONは消されます。これが<b>二重コイル</b>です。</p>
<h4>直し方</h4><p>条件ごとに内部リレーへ分けて（例：自動=M20、手動=M21）、最後に<b>M20とM21のOR</b>でY20を1回だけ書きます。</p></details>
<div class="spec"><b>仕様</b>：自動（X8=ON）は運転中（M0）かつ後退端（X5）でY20。手動（X8=OFF）はX9を押している間だけ、後退端（X5）でY20。</div>
<p class="note">講習 <a href="#/seminar/S-2">S-2 PLC</a> の内容です。</p>`,
    setup: (ed) => online(ed, { connected: true, run: true, prog: PROG_DOUBLE() }),
    tasks: [{ t: 'モニタで現象を確認する', check: ev('monitor') }, { t: '原因の回路を直す', check: (ed) => ed.prog.rows.filter((r) => r.cells.some((c) => c && c.t === 'OUT' && c.d === 'Y20')).length === 1 }, { t: '修正版をPLCに書き込む', check: ev('write') }],
    spec: [
      { set: { X8: 1, X5: 1 } },
      { press: 'X0', expect: { Y22: 1, Y20: 1 }, msg: '自動運転' },
      { set: { X8: 0 }, wait: 200, expect: { Y20: 0 }, msg: '手動に切替' },
      { set: { X9: 1 }, wait: 200, expect: { Y20: 1 }, msg: '寸動ON' },
      { set: { X9: 0 }, wait: 200, expect: { Y20: 0 }, msg: '寸動OFF' },
    ],
    answer: '<pre>M0 X8 X5 ────( M20 )\n/X8 X9 X5 ───( M21 )\nM20 ┬────────( Y20 )\nM21 ┘</pre>',
  },
  {
    id: '5-8', ch: 5, title: 'トラブル⑦「ときどき止まる」',
    intro: `<p><b>現象：</b>運転中の装置が、<b>何もしていないのに時々止まります</b>。止まった後に見ても、スイッチもセンサも正常です。</p>
<p>一瞬の途切れは、ランプやモニタの目視では見えません。<b>波形モニタ</b>で記録します。</p>
<ol><li><b>デバッグ → 波形モニタ</b>（ツールバー「波形」）を開く</li>
<li>デバイスに X0 X1 X2 X3 M0 Y20、トリガは <b>M0がOFFになったとき</b>。<b>記録開始</b>を押す</li>
<li>模擬装置の<b>運転</b>ボタンを押し、止まるのを待つ（自動で記録が止まる）</li>
<li>赤線（M0がOFFした瞬間）を拡大し、<b>同じ瞬間に変化した入力</b>を探す</li></ol>
<p class="note">💡 実機では、CPUのサンプリングトレースやレコーダ機能が同じ役目です。SDカードと合わせて、設備を発注するときに仕様へ入れておくと、後で原因を追えます。</p>`,
    setup: (ed) => online(ed, { connected: true, run: true, prog: PROG_AUTO(), faults: { x1Flick: true } }),
    tasks: [{ t: '波形モニタを開く', check: ev('trace') }, { t: 'M0がOFFした瞬間を記録する', check: ev('traceTrig:M0') }],
    quiz: [
      { q: 'M0がOFFしたのと同じ瞬間に変化していた入力は？', opts: ['X1（停止PB・b接点）が一瞬OFF', 'X2（非常停止）が一瞬OFF', 'X3（到着センサ）がON'], a: 0, shuffle: true, reveal: true, exp: 'X1が1スキャン（10ms）だけ途切れ、自己保持が切れました。' },
      { q: '次に調べる場所は？', opts: ['停止PBの端子の緩み・配線・接点', 'ラダーの作り直し', 'インバータのパラメータ'], a: 0, shuffle: true, exp: 'b接点が一瞬切れる＝振動による端子の緩みや断線しかけが第一候補です。増し締めし、ケーブルを揺らして再現するか確認します。' },
    ],
  },

  // ===================== 第6章 =====================
  {
    id: '6-1', ch: 6, title: '実践：自動運転サイクルを作る',
    intro: `<p>これまでの総まとめです。模擬装置を自動運転するプログラムをゼロから作りましょう。</p>
<div class="spec"><b>仕様</b><ol>
<li>運転PB（X0）で運転開始、停止PB（X1）・非常停止（X2）で停止。運転中は運転灯Y22点灯</li>
<li>運転中はコンベア（Y20）を回す。ただし<b>シリンダ後退端（X5）がONのときだけ</b></li>
<li>ワークが到着（X3）したらコンベアを止め、シリンダ前進（Y21）</li>
<li>前進端（X4）で後退に切り替え、後退端（X5）に戻ったらコンベア再開</li>
<li>ワークを流出させずに、すべて良品シュートへ押し出す</li></ol></div>
<p><b>設計のコツ</b>：工程を「待機 → 押出し前進 → 後退」のように分け、内部リレーMで状態を表すと分かりやすくなります。</p>
${IO_TABLE}
<p>自動判定では、装置ごと40秒間シミュレーションして、押出し数・流出数・インターロック違反をチェックします。</p>`,
    setup: (ed) => online(ed, { connected: true, run: true, editor: blank() }),
    machineTest: (prog) => {
      let both = false;
      const r = runMachine(prog, {
        ms: 40000,
        script: [{ at: 500, btn: 'start', v: true }, { at: 700, btn: 'start', v: false }],
        everyTick: (plc) => { if (plc.getBit('Y20') && plc.getBit('Y21')) both = true; return both ? 'コンベア運転中にシリンダが前進しました（インターロック違反）' : null; },
      });
      if (r.fail) return { ok: false, log: [r.fail] };
      const log = [`押出し（良品）: ${r.m.count.ok} 個`, `流出: ${r.m.count.over} 個`];
      if (r.viol) return { ok: false, log: [...log, '✖ ' + r.viol] };
      if (!r.plc.getBit('Y22')) return { ok: false, log: [...log, '✖ 運転灯Y22が点いていません'] };
      if (r.m.count.over > 0) return { ok: false, log: [...log, '✖ ワークが流出しました'] };
      if (r.m.count.ok < 6) return { ok: false, log: [...log, '✖ 押出し数が少なすぎます（40秒で6個以上）'] };
      // 停止確認
      const s = runSpec(prog, [{ press: 'X0', expect: { Y22: 1 } }, { set: { X1: 0 }, expect: { Y22: 0, Y20: 0 }, msg: '停止PB' }]);
      if (!s.ok) return { ok: false, log: [...log, s.fail] };
      return { ok: true, log: [...log, '✔ 流出なし・インターロック違反なし・停止OK'] };
    },
    answer: '解答例は第5章で使ったプログラム（M0運転中／M10押出し工程中／M11前進完了）です。第3章3-1のレッスンでモニタしながら読んでみましょう。',
  },
  {
    id: '6-2', ch: 6, title: '実践：異常処理を加える',
    intro: `<p>実際の設備では、正常動作より<b>異常処理</b>の回路の方が多くなることもあります。</p>
<div class="spec"><b>仕様</b>（6-1の回路に追加、または単独でも可）<ol>
<li>運転PB（X0）で運転（Y22点灯）、停止PB（X1）・非常停止（X2）で停止。運転中かつ後退端（X5）でコンベアY20</li>
<li>インバータ異常（X6）が入ったら運転を止める（Y20・Y22 OFF）</li>
<li>異常中は異常表示灯（Y23）を<b>1秒周期で点滅</b>（特殊リレー <code>SM412</code>＝1秒クロック）</li>
<li>異常発生でブザー（Y25）ON。<b>リセットPB（X9）でブザー停止</b></li>
<li>異常が解除（X6 OFF）されるまでは運転PBを押しても運転しない</li></ol></div>
<p class="note">💡 ブザーは「異常が起きた瞬間（X6の立上り）にSET、X9でRST」にすると、異常が続いていても止められます。</p>`,
    setup: (ed) => online(ed, { connected: true, run: true, editor: blank() }),
    spec: [
      { press: 'X0', expect: { Y22: 1, Y20: 1 } },
      { set: { X6: 1 }, expect: { Y20: 0, Y22: 0, Y25: 1 }, msg: '異常で停止・ブザー' },
      { wait: 600, note: '点滅の確認（0.5秒ずつON/OFF）' },
      { custom: 'blink' },
      { press: 'X9', expect: { Y25: 0 }, msg: 'リセットでブザー停止' },
      { press: 'X0', expect: { Y22: 0 }, msg: '異常中は運転しない' },
      { set: { X6: 0 }, wait: 1100, expect: { Y23: 0 }, msg: '異常解除で消灯' },
      { press: 'X0', expect: { Y22: 1, Y20: 1 }, msg: '再運転' },
    ],
  },
];

// 6-2 点滅チェックはrunSpec拡張で
export function runLessonSpec(lesson, prog) {
  if (lesson.id === '6-2') {
    const steps = lesson.spec;
    const i = steps.findIndex((s) => s.custom === 'blink');
    const before = steps.slice(0, i), after = steps.slice(i + 1);
    // 点滅：前半を実行したあと、0.1秒刻みで1.2秒間Y23を観測
    const r1 = runSpec(prog, before);
    if (!r1.ok) return r1;
    const samples = [];
    for (let t = 0; t <= 1200; t += 100) {
      const r = runSpec(prog, [...before, { wait: t }]);
      if (!r.ok) return r;
      samples.push(probe(prog, [...before, { wait: t }], 'Y23'));
    }
    const on = samples.filter(Boolean).length;
    if (on === 0 || on === samples.length) return { ok: false, log: [...r1.log, `✖ 異常表示灯Y23が点滅していません（1.2秒間ずっと${on ? 'ON' : 'OFF'}）`], fail: 'Y23が点滅していない' };
    const r2 = runSpec(prog, [...before, ...after]);
    return { ...r2, log: [...r1.log, '  ✔ Y23が点滅している', ...r2.log.slice(r1.log.length)] };
  }
  return runSpec(prog, lesson.spec);
}

function probe(prog, steps, dev) {
  // runSpecと同じ手順を実行して、最後のデバイス値を返す
  let val = 0;
  runSpec(prog, [...steps, { expect: {} }]);
  const r = runSpec(prog, [...steps, { expect: { [dev]: 1 } }]);
  val = r.ok ? 1 : 0;
  return val;
}
