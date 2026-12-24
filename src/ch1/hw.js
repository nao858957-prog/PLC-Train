// 第1章：制御盤の電気モデル。PLC（ラダー）＋模擬装置＋盤内機器の通電状態を計算し、
// テスターで測る電圧・抵抗を返す。
import { PLC } from '../plc/plc.js';
import { Machine } from '../sim/machine.js';
import { PROG_AUTO } from '../lessons/programs.js';

const AC_PHASE = { R0: 'R', S0: 'S', T0: 'T', R1: 'R', S1: 'S', T1: 'T', L11: 'R', L21: 'S', IR: 'R', IS: 'S', IT: 'T', U: 'U', V: 'V', W: 'W', MCA1: 'R', MCA2: 'S', THR95: 'R', THR96: 'R', PE: 'E', U2: 'R', V2: 'S', W2: 'T' };

export class Hardware {
  constructor() {
    this.plc = new PLC();
    this.plc.load(PROG_AUTO());
    this.m = new Machine();
    this.m.autoSupply = true;
    this.reset();
  }

  reset(faults = {}) {
    this.faults = { ...faults };
    this.elb = true; this.cp1 = true; this.cp2 = true; this.cp3 = true;
    this.plcSwitch = faults.plcStop ? 'STOP' : 'RUN';
    this.invAlarm = false; this.invCode = '';
    this.thrTrip = false;
    this.valveOpen = !faults.airLow;
    this.invRunT = 0; this.pumpRunT = 0;
    this.m.reset();
    this.plc.clearDevices(false);
    this.x1flick = true;
    this.log = [];
    this.t = 0;
    if (faults.sensorShort) this.cp2 = false;
  }

  // 計算済みの状態
  calc() {
    const f = this.faults, m = this.m;
    const s = {};
    s.ac = this.elb;
    s.ctrl = s.ac && this.cp1;
    s.dc = s.ctrl ? 24 : 0;
    s.p2 = s.dc && this.cp2 ? 24 : 0;
    s.comO = s.p2 && !f.f1Blown ? 24 : 0;
    s.plcPower = s.ctrl;
    s.plcRun = s.plcPower && this.plcSwitch === 'RUN';
    s.invPower = s.ac && this.cp3;
    const sen = m.sensors();
    // 入力接点（スイッチ・センサの出力が閉じているか）
    const closed = {
      X0: m.btn.start,
      X1: !m.btn.stop && (!f.x1Loose || this.x1flick),
      X2: !m.btn.estop,
      X3: sen.ph1 && !f.ph1Cable,
      X4: sen.fwd,
      X5: sen.back && !(f.sw5Shift && m.pushedOnce),
      X6: this.invAlarm,
      X7: this.thrTrip,
      X8: m.btn.auto,
      X9: m.btn.reset,
      XA: sen.ph2,
    };
    s.closed = closed;
    s.sensorLed = { ph1: s.p2 && !f.ph1Cable, ph2: !!s.p2, ph1Det: s.p2 && !f.ph1Cable && sen.ph1, ph2Det: s.p2 && sen.ph2, sw4: s.p2 && sen.fwd, sw5: s.p2 && sen.back && !(f.sw5Shift && m.pushedOnce) };
    s.X = {};
    for (const k in closed) s.X[k] = !!(s.p2 && closed[k]);
    // 出力（PLC内部のY）
    s.Yint = {};
    for (const y of ['Y20', 'Y21', 'Y22', 'Y23', 'Y24', 'Y25']) s.Yint[y] = s.plcRun && !!this.plc.getBit(y);
    s.Yv = {};
    for (const y in s.Yint) s.Yv[y] = s.Yint[y] && s.comO ? 24 : 0;
    s.cr1Led = s.Yv.Y20 > 0;
    s.cr1 = s.cr1Led && !f.cr1Open;
    s.cr2 = s.Yv.Y24 > 0;
    s.sol = s.Yv.Y21 > 0;
    s.lampRun = s.Yv.Y22 > 0; s.lampAlarm = s.Yv.Y23 > 0; s.buzzer = s.Yv.Y25 > 0;
    s.mc = s.ctrl && s.cr2 && !this.thrTrip;
    s.invRun = s.invPower && s.cr1 && !this.invAlarm;
    s.air = this.valveOpen ? 0.5 : 0.05; // MPa
    return s;
  }

  step(dt) {
    this.t += dt;
    const f = this.faults;
    if (f.x1Loose && this.x1flick && Math.random() < dt / 5000) this.x1flick = false;
    if (f.x1Loose && !this.x1flick && Math.random() < dt / 150) this.x1flick = true;
    let s = this.calc();
    for (const k in s.X) this.plc.setBit(k, s.X[k]);
    if (s.plcRun) this.plc.scan(dt);
    s = this.calc();
    // インバータ過電流（負荷の拘束）
    if (s.invRun && f.invOC) { this.invRunT += dt; if (this.invRunT > 1500) { this.invAlarm = true; this.invCode = 'E.OC1'; this.invRunT = 0; } }
    // サーマル（過負荷）
    if (s.mc && f.thrOver) { this.pumpRunT += dt; if (this.pumpRunT > 2500) { this.thrTrip = true; this.pumpRunT = 0; } }
    // 短絡したままCP2を入れると再トリップ
    if (f.sensorShort && this.cp2) { this.cp2 = false; this.onEvent && this.onEvent('cp2retrip'); }
    s = this.calc();
    this.state = s;
    this.m.step(dt, {
      conveyor: s.invRun && !f.invOC,
      sol: s.sol, air: this.valveOpen ? 1 : 0,
      pump: s.mc, lampRun: s.lampRun, lampAlarm: s.lampAlarm, buzzer: s.buzzer,
    });
    if (f.invOC && s.invRun) this.m.convRunning = false;
  }

  // ---- 操作 ----
  resetInverter() {
    if (!this.invAlarm) return 'インバータは異常ではありません';
    this.invAlarm = false; this.invCode = '';
    return this.faults.invOC ? 'リセットしました。…原因（機械の拘束）が残っていると、運転すると再びトリップします' : 'インバータをリセットしました';
  }
  resetThr() {
    if (!this.thrTrip) return 'サーマルリレーはトリップしていません';
    this.thrTrip = false;
    return this.faults.thrOver ? 'リセットしました。…過負荷の原因が残っていると再びトリップします' : 'サーマルリレーをリセットしました';
  }

  // ---- テスター ----
  nodeOf(tp) { return TP[tp] ? TP[tp].node : null; }

  // ノードの状態: {sys:'AC', ph, live} | {sys:'DC', v}
  node(n) {
    const s = this.state || this.calc();
    const ac = (live) => ({ sys: 'AC', ph: AC_PHASE[n], live });
    switch (n) {
      case 'R0': case 'S0': case 'T0': return ac(true);
      case 'R1': case 'S1': case 'T1': return ac(s.ac);
      case 'L11': case 'L21': return ac(s.ctrl);
      case 'IR': case 'IS': case 'IT': return ac(s.invPower);
      case 'U': case 'V': case 'W': return { sys: 'AC', ph: AC_PHASE[n], live: s.invRun, inv: true };
      case 'U2': case 'V2': case 'W2': return ac(s.mc);
      case 'THR95': return ac(s.ctrl && s.cr2);
      case 'THR96': return ac(s.ctrl && s.cr2 && !this.thrTrip);
      case 'MCA1': return ac(s.ctrl && s.cr2 && !this.thrTrip);
      case 'MCA2': return ac(s.ctrl);
      case 'PE': return { sys: 'AC', ph: 'E', live: true };
      case 'P': return { sys: 'DC', v: s.dc };
      case 'N': return { sys: 'DC', v: 0, ok: s.dc > 0 };
      case 'P2': return { sys: 'DC', v: s.p2 };
      case 'COMO': return { sys: 'DC', v: s.comO };
      case 'STF': return { sys: 'DCI', v: s.invPower && !s.cr1 ? 24 : 0 };
      case 'SD': return { sys: 'DCI', v: 0 };
    }
    if (/^X[0-9A]$/.test(n)) {
      // プラスコモン（シンク入力）：入力ONで端子は0V付近、OFFでCOM電位付近
      if (!s.p2) return { sys: 'DC', v: 0 };
      return { sys: 'DC', v: s.closed[n] ? 0.6 : 23.2 };
    }
    if (/^Y2[0-5]$/.test(n)) return { sys: 'DC', v: s.Yv[n] };
    return { sys: 'NONE' };
  }

  measure(redTp, blackTp, mode) {
    const a = this.nodeOf(redTp), b = this.nodeOf(blackTp);
    if (!a || !b) return { text: '----' };
    const s = this.state || this.calc();
    const jitter = (v, p = 0.01) => v * (1 + (Math.random() - 0.5) * p);
    if (mode === 'OHM') {
      if (s.ac) return { text: '通電中', warn: '⚠ 通電中に抵抗（Ω）レンジで測ってはいけません！テスターの故障・感電の原因になります。ELBをOFFにしてから測定します。' };
      const r = this.resistance(a, b);
      return { text: r === null ? 'O.L' : r < 10 ? r.toFixed(1) + ' Ω' : Math.round(r) + ' Ω' };
    }
    const na = this.node(a), nb = this.node(b);
    if (na.sys === 'AC' && nb.sys === 'AC') {
      let v = 0;
      if (na.live && nb.live && na.ph !== nb.ph) {
        if (na.ph === 'E' || nb.ph === 'E') { const p = na.ph === 'E' ? nb.ph : na.ph; v = p === 'S' ? 0 : 202; if (na.inv || nb.inv) v = 0; }
        else if (na.inv || nb.inv) v = (na.inv && nb.inv) ? 195 : 0;
        else v = 202;
      }
      if (mode === 'ACV') return { text: v ? jitter(v).toFixed(0) + ' V~' : '0.0 V~' };
      return { text: '0.0 V', warn: v ? 'DCレンジでは交流は測れません（0Vに見える）。ACVレンジに切り替えましょう。' : null };
    }
    if ((na.sys === 'DC' && nb.sys === 'DC') || (na.sys === 'DCI' && nb.sys === 'DCI')) {
      const v = na.v - nb.v;
      if (mode === 'DCV') return { text: (Math.abs(v) < 0.05 ? '0.00' : jitter(v, 0.004).toFixed(2)) + ' V' };
      return { text: '0.0 V~', warn: Math.abs(v) > 1 ? 'ACレンジでは直流は正しく測れません。DCVレンジに切り替えましょう。' : null };
    }
    return { text: mode === 'DCV' ? '0.00 V' : '0.0 V~', warn: '系統が違う（交流と直流など）2点を測っています。同じ回路の＋と－（相と相）を測りましょう。' };
  }

  resistance(a, b) {
    if (a === b) return 0.1;
    const f = this.faults;
    const k = [a, b].sort().join('|');
    const T = {
      'N|Y20': f.cr1Open ? null : 640,
      'N|Y24': 640,
      'N|Y21': 470,
      'N|Y22': 1200, 'N|Y23': 1200, 'N|Y25': 900,
      'COMO|P2': f.f1Blown ? null : 0.2,
      'P|P2': this.cp2 ? 0.1 : null,
      'THR95|THR96': this.thrTrip ? null : 0.1,
      'MCA1|MCA2': 180,
      'U|V': 4.2, 'V|W': 4.2, 'U|W': 4.2,
      'L11|R1': this.cp1 ? 0.1 : null, 'L21|S1': this.cp1 ? 0.1 : null,
      'IR|R1': this.cp3 ? 0.1 : null, 'IS|S1': this.cp3 ? 0.1 : null, 'IT|T1': this.cp3 ? 0.1 : null,
      'U2|V2': 6.8, 'V2|W2': 6.8, 'U2|W2': 6.8,
      'R0|R1': this.elb ? 0.1 : null, 'S0|S1': this.elb ? 0.1 : null, 'T0|T1': this.elb ? 0.1 : null,
    };
    if (k in T) return T[k];
    // 短絡故障：+24Vと0V間がほぼ0Ω
    if (f.sensorShort && (k === 'N|P2')) return 0.3;
    return null;
  }
}

// テストポイント定義（3D側で位置を付ける）
export const TP = {
  ELB_R0: { node: 'R0', label: 'ELB 一次側 R' }, ELB_S0: { node: 'S0', label: 'ELB 一次側 S' }, ELB_T0: { node: 'T0', label: 'ELB 一次側 T' },
  ELB_R1: { node: 'R1', label: 'ELB 二次側 R' }, ELB_S1: { node: 'S1', label: 'ELB 二次側 S' }, ELB_T1: { node: 'T1', label: 'ELB 二次側 T' },
  CP1_P1: { node: 'R1', label: 'CP1 一次側 R1' }, CP1_P2: { node: 'S1', label: 'CP1 一次側 S1' },
  CP1_1: { node: 'L11', label: 'CP1 二次側 L11' }, CP1_2: { node: 'L21', label: 'CP1 二次側 L21' },
  CP3_R1: { node: 'R1', label: 'CP3 一次側 R1' }, CP3_S1: { node: 'S1', label: 'CP3 一次側 S1' }, CP3_T1: { node: 'T1', label: 'CP3 一次側 T1' },
  CP3_R: { node: 'IR', label: 'CP3 二次側 R' }, CP3_S: { node: 'IS', label: 'CP3 二次側 S' }, CP3_T: { node: 'IT', label: 'CP3 二次側 T' },
  PS_L: { node: 'L11', label: '24V電源 入力 L' }, PS_N: { node: 'L21', label: '24V電源 入力 N' },
  PS_P: { node: 'P', label: '24V電源 出力 +V' }, PS_M: { node: 'N', label: '24V電源 出力 −V(0V)' },
  CP2_1: { node: 'P', label: 'CP2 一次側(+24V)' }, CP2_2: { node: 'P2', label: 'CP2 二次側(+24V I/O)' },
  F1_1: { node: 'P2', label: 'ヒューズF1 入' }, F1_2: { node: 'COMO', label: 'ヒューズF1 出' },
  IN_COM: { node: 'P2', label: '入力ユニット COM' },
  IN_X0: { node: 'X0', label: '入力 X0' }, IN_X1: { node: 'X1', label: '入力 X1' }, IN_X2: { node: 'X2', label: '入力 X2' }, IN_X3: { node: 'X3', label: '入力 X3' },
  IN_X4: { node: 'X4', label: '入力 X4' }, IN_X5: { node: 'X5', label: '入力 X5' }, IN_X6: { node: 'X6', label: '入力 X6' }, IN_X7: { node: 'X7', label: '入力 X7' },
  OUT_COM: { node: 'COMO', label: '出力ユニット COM' },
  OUT_Y20: { node: 'Y20', label: '出力 Y20' }, OUT_Y21: { node: 'Y21', label: '出力 Y21' }, OUT_Y22: { node: 'Y22', label: '出力 Y22' },
  OUT_Y23: { node: 'Y23', label: '出力 Y23' }, OUT_Y24: { node: 'Y24', label: '出力 Y24' }, OUT_Y25: { node: 'Y25', label: '出力 Y25' },
  CR1_A1: { node: 'Y20', label: 'CR1 コイル A1(+)' }, CR1_A2: { node: 'N', label: 'CR1 コイル A2(−)' },
  CR2_A1: { node: 'Y24', label: 'CR2 コイル A1(+)' }, CR2_A2: { node: 'N', label: 'CR2 コイル A2(−)' },
  PLC_L: { node: 'L11', label: 'PLC電源ユニット L' }, PLC_N: { node: 'L21', label: 'PLC電源ユニット N' },
  MC_L1: { node: 'R1', label: 'MC1 主接点 一次側 1/L1' }, MC_L2: { node: 'S1', label: 'MC1 主接点 一次側 3/L2' }, MC_L3: { node: 'T1', label: 'MC1 主接点 一次側 5/L3' },
  MC_A1: { node: 'MCA1', label: 'MC1 コイル A1' }, MC_A2: { node: 'MCA2', label: 'MC1 コイル A2' },
  THR_95: { node: 'THR95', label: 'THR 95' }, THR_96: { node: 'THR96', label: 'THR 96' },
  THR_T1: { node: 'U2', label: 'THR 主回路 二次側 2/T1' }, THR_T2: { node: 'V2', label: 'THR 主回路 二次側 4/T2' }, THR_T3: { node: 'W2', label: 'THR 主回路 二次側 6/T3' },
  TB2_U1: { node: 'U', label: 'TB2 U1（コンベア M1）' }, TB2_V1: { node: 'V', label: 'TB2 V1（コンベア M1）' }, TB2_W1: { node: 'W', label: 'TB2 W1（コンベア M1）' },
  TB2_U2: { node: 'U2', label: 'TB2 U2（ポンプ M2）' }, TB2_V2: { node: 'V2', label: 'TB2 V2（ポンプ M2）' }, TB2_W2: { node: 'W2', label: 'TB2 W2（ポンプ M2）' },
  INV_R: { node: 'IR', label: 'INV 電源 R/L1' }, INV_S: { node: 'IS', label: 'INV 電源 S/L2' }, INV_T: { node: 'IT', label: 'INV 電源 T/L3' },
  INV_U: { node: 'U', label: 'INV 出力 U' }, INV_V: { node: 'V', label: 'INV 出力 V' }, INV_W: { node: 'W', label: 'INV 出力 W' },
  INV_STF: { node: 'STF', label: 'INV 制御端子 STF' }, INV_SD: { node: 'SD', label: 'INV 制御端子 SD' },
  TB_1: { node: 'P2', label: 'TB1-1 +24V' }, TB_2: { node: 'N', label: 'TB1-2 0V' }, TB_3: { node: 'X0', label: 'TB1-3 X0 運転PB' },
  TB_4: { node: 'X1', label: 'TB1-4 X1 停止PB' }, TB_5: { node: 'X2', label: 'TB1-5 X2 非常停止' }, TB_6: { node: 'P2', label: 'TB1-6 PH1 茶(+24V)' },
  TB_7: { node: 'N', label: 'TB1-7 PH1 青(0V)' }, TB_8: { node: 'X3', label: 'TB1-8 PH1 黒(X3)' }, TB_9: { node: 'X5', label: 'TB1-9 SW2 (X5)' },
  TB_10: { node: 'Y21', label: 'TB1-10 SOL1 +' }, TB_11: { node: 'N', label: 'TB1-11 SOL1 −' },
  PE: { node: 'PE', label: '接地端子（PE）' },
};

// ---- トラブル演習シナリオ ----
export const SCENARIOS = [
  {
    id: '1-6', title: '装置が全く動かない', faults: { sensorShort: true },
    report: '朝、オペレータが運転ボタンを押しても装置が動かない。前日の夕方、センサ周りの配線を直したらしい。',
    hints: ['PLCの入力ユニットのLEDはどうなっている？', '24V電源の出力（+V〜−V）を測ってみよう', 'CP2（DC24V用サーキットプロテクタ）のレバーの位置は？'],
    q: '原因として正しいものは？',
    opts: ['PLCのCPU故障', '24V I/O回路の短絡でCP2がトリップした', 'ELB（漏電遮断器）がトリップした', 'インバータの故障'],
    a: 1,
    exp: '24V電源の出力は24Vあるが、CP2の二次側が0V。CP2がトリップしてセンサ・入力回路に電気が来ていない。<b>原因（短絡＝配線の被覆破れ・噛み込み）を探して直さずにリセットすると、すぐ再トリップします</b>。前日に触った箇所から確認するのが近道です。',
    fix: (hw) => { hw.faults.sensorShort = false; return '短絡箇所（センサケーブルの噛み込み）を修理しました。CP2のレバーをONに戻してください（CP2をクリック→リセット）。'; },
  },
  {
    id: '1-7', title: '運転灯は点くのにコンベアが動かない', faults: { cr1Open: true },
    report: '運転ボタンを押すと運転表示灯は点く。でもコンベアがまったく動かない。インバータの表示は「0.00」のまま。',
    hints: ['PLCの出力 Y20 のLEDは点いている？', '中継リレーCR1のLEDは？ 動作表示（機械式の窓）は？', 'CR1のコイル端子 A1-A2 の電圧を測ろう。電源OFFでコイル抵抗も'],
    q: '原因として正しいものは？',
    opts: ['PLCのプログラム不良', '中継リレーCR1の不良（コイル断線）', 'コンベアモータの焼損', '運転押ボタンの故障'],
    a: 1,
    exp: 'Y20の出力LEDもCR1のLEDも点き、コイルに24Vが来ているのに接点が動かない → リレー本体の不良。LEDはコイルと並列なので「LEDが点いている＝リレーが動いている」とは限りません。電源OFFでコイル抵抗を測るとO.L（断線）。同型のリレーと差し替えます（ソケット式なので交換は簡単）。',
    fix: (hw) => { hw.faults.cr1Open = false; return '中継リレーCR1を新品に交換しました。'; },
  },
  {
    id: '1-8', title: 'コンベアは動くがシリンダが出ない', faults: { airLow: true },
    report: 'ワークがセンサ位置で止まり、そのまま装置が止まっている。シリンダが前進しない。電磁弁のランプは点いているようだ。',
    hints: ['出力Y21のLEDと、電磁弁SOL1のランプを確認', 'FRL（エアフィルタ・レギュレータ）の圧力計は何MPa？', '電気が来ているのに動かない → 空気側を疑う'],
    q: '原因として正しいものは？',
    opts: ['電磁弁への配線の断線', 'エア圧の低下（供給バルブが閉じている）', 'オートスイッチの位置ズレ', 'PLC出力ユニットの故障'],
    a: 1,
    exp: '電磁弁のランプが点いている＝電気は来ている。圧力計が0.05MPa程度しかなく、エアが来ていない。元のボールバルブが閉じていた。通常は0.4〜0.5MPa程度。「電気」と「空気」を切り分けるのがポイント。',
    fix: (hw) => { hw.valveOpen = true; hw.faults.airLow = false; return 'FRLの供給バルブを開けました（圧力 0.5MPa）。'; },
  },
  {
    id: '1-9', title: '突然コンベアが止まり、異常灯が点滅', faults: { invOC: true },
    report: '運転中、コンベアが急停止し、赤い異常表示灯が点滅している。インバータの表示部に何か文字が出ている。',
    hints: ['運転ボタンを押してしばらく待ってみよう', 'インバータの表示部（アラームコード）を見る', 'PLC入力X6（インバータ異常）は？'],
    q: 'インバータの「E.OC1」アラームの意味と、最初にやることは？',
    opts: ['電源電圧低下 → 電源を入れ直す', '加速中の過電流 → 機械の拘束・噛み込みがないか確認', '通信異常 → ケーブルを交換', 'パラメータ異常 → インバータを交換'],
    a: 1,
    exp: 'E.OC1は加速中の過電流。モータに無理な負荷がかかった（ワークの噛み込み、ベルトの張り過ぎ、ベアリング不良など）。<b>リセットだけ繰り返すとインバータやモータを壊します</b>。まず電源を切って機械側を手で回せるか確認。アラームコードはメーカーの取扱説明書で必ず確認します。',
    fix: (hw) => { hw.faults.invOC = false; return 'コンベアに噛み込んだ異物を除去しました。インバータの STOP/RESET キーでリセットし、運転してください。'; },
  },
  {
    id: '1-10', title: 'ポンプが止まり、異常灯が点滅', faults: { thrOver: true },
    report: '運転開始から少しすると、クーラントポンプが止まって異常表示灯が点滅する。',
    hints: ['運転してしばらく待つ', '電磁接触器MC1とサーマルリレーTHRの状態は？（トリップ表示）', 'PLC入力X7は？'],
    q: '原因として正しいものは？',
    opts: ['MC1のコイル断線', 'ポンプモータの過負荷でサーマルリレーがトリップ', 'PLCの出力ユニット故障', '24V電源の故障'],
    a: 1,
    exp: 'サーマルリレー（THR）はモータに流れる電流を監視し、過負荷が続くとトリップしてMCのコイル回路を切ります。トリップ表示が出ている。フィルタ詰まり・異物・軸受け不良などの原因を取り除いてから、リセットボタンで復帰。<b>設定値を勝手に上げてはいけません</b>（モータ焼損の原因）。',
    fix: (hw) => { hw.faults.thrOver = false; return 'ポンプのストレーナの詰まりを清掃しました。THRのリセットボタンを押して復帰してください。'; },
  },
  {
    id: '1-11', title: '1個押し出したら止まったまま', faults: { sw5Shift: true },
    report: '運転すると最初は正常に流れるが、ワークを1個押し出したあとシリンダが戻ったところで止まってしまう。エラー表示は無い。（運転ボタンを押して、1個目が押し出されるまで様子を見てください）',
    hints: ['シリンダの後退端オートスイッチ（SW2）のLEDは？', 'PLC入力X5のLEDは？', '入力端子 X5 とCOMの電圧'],
    q: '原因として正しいものは？',
    opts: ['シリンダのパッキン摩耗', '後退端オートスイッチ（SW2）の位置ズレ', '電磁弁のコイル焼損', 'コンベアモータの過負荷'],
    a: 1,
    exp: 'シリンダは戻っているのにSW2のLEDもX5も点かない → オートスイッチがピストン位置からズレている（固定ネジの緩み）。正しい位置に合わせ、LEDが点く範囲の中央で固定します。',
    fix: (hw) => { hw.faults.sw5Shift = false; return 'オートスイッチSW2の位置を合わせて固定しました。'; },
  },
  {
    id: '1-12', title: '出力ランプは点くのに何も動かない', faults: { f1Blown: true },
    report: '運転ボタンを押すと、PLCの出力LEDはいくつか点くのに、運転灯もコンベアも何も動かない。',
    hints: ['出力ユニットのLED（Y20,Y22）は？', '出力端子 Y22 と 0V の電圧は？', '出力ユニットのCOMの電圧、ヒューズF1の前後'],
    q: '原因として正しいものは？',
    opts: ['PLCのプログラム不良', '出力COM回路のヒューズF1が溶断', '全ての負荷が同時に故障', '運転PBの故障'],
    a: 1,
    exp: '出力LEDはPLC内部の信号なので点くが、出力COMに電圧が来ていないため負荷に電気が流れない。F1の一次側24V・二次側0V → 溶断。<b>溶断の原因（負荷の短絡など）を調べてから</b>同じ定格のヒューズに交換します。',
    fix: (hw) => { hw.faults.f1Blown = false; return '短絡した配線を修理し、ヒューズF1を同定格品に交換しました。'; },
  },
  {
    id: '1-13', title: 'ときどき勝手に止まる', faults: { x1Loose: true },
    report: '運転中、ときどき何も触っていないのに装置が止まる。止まるタイミングはバラバラ。',
    hints: ['運転して、PLC入力X1（停止PB）のLEDをよく見る', '端子台 TB1-4（X1）と0Vの電圧を何度か測ってみよう', '「ときどき」は接触不良を疑う'],
    q: '原因として正しいものは？',
    opts: ['プログラムのバグ', '停止PB回路（X1）の端子ネジの緩み（接触不良）', 'インバータの故障', 'センサの汚れ'],
    a: 1,
    exp: 'X1のLEDが一瞬消える＝停止PBのb接点回路が瞬間的に切れている。b接点回路は切れると「停止」になる安全側設計。端子台のネジ緩みや、振動する部分のケーブル断線を疑い、増し締め・配線確認を行います。',
    fix: (hw) => { hw.faults.x1Loose = false; hw.x1flick = true; return '端子台TB1-4のネジを増し締めしました。'; },
  },
  {
    id: '1-14', title: '朝から何をしても動かない', faults: { plcStop: true },
    report: '昨日、保全担当がプログラムを修正した。今朝電源を入れたら、何をしても動かない。',
    hints: ['CPUユニットのLED（RUN）を見よう', 'CPUのRUN/STOPスイッチの位置は？'],
    q: '原因として正しいものは？',
    opts: ['プログラムが消えた', 'CPUのスイッチがSTOPのままになっている', '入力ユニットの故障', '電源ユニットの故障'],
    a: 1,
    exp: '作業後にSTOPのまま戻し忘れるのはよくある話。RUNにすれば動きます。作業後の「元に戻す」チェックリストを作りましょう。',
    fix: (hw) => { hw.faults.plcStop = false; return 'CPUのスイッチをRUNにしてください（CPUをクリック→RUN）。'; },
  },
  {
    id: '1-15', title: 'ワークが流れ落ちる', faults: { ph1Cable: true },
    report: 'コンベアは動くが、ワークが押し出されずに流出する。昨日までは正常だった。',
    hints: ['センサPH1の電源表示灯は？', '端子台TB1-6（茶）とTB1-7（青）の電圧は？ → 24Vあれば盤内は正常', '盤内が正常なら、端子台からセンサまでのケーブル'],
    q: '原因として正しいものは？',
    opts: ['24V電源の故障', 'センサケーブル（端子台〜センサ間）の断線', 'PLC入力ユニットの故障', 'インバータの故障'],
    a: 1,
    exp: '端子台では24Vが出ているのに、センサの電源ランプが消えている → 端子台からセンサまでのケーブルが断線（可動部での屈曲疲労・踏まれて損傷など）。<b>「どこまで電気が来ているか」を端子台で区切って調べる</b>のが基本です。',
    fix: (hw) => { hw.faults.ph1Cable = false; return 'センサケーブルを交換しました。'; },
  },
];
