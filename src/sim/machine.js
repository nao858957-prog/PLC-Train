// 模擬装置（コンベア＋押出しシリンダ）の物理モデル。
// ラダーエディタ（2D）と第1章の3D制御盤で共通に使う。

export const IO_LIST = [
  ['X0', '運転押ボタン', '運転PB（a接点）'],
  ['X1', '停止押ボタン', '停止PB（b接点：押さないとON）'],
  ['X2', '非常停止', '非常停止（b接点：押さないとON）'],
  ['X3', 'ワーク到着センサ', '光電センサPH1（コンベア終端）'],
  ['X4', 'シリンダ前進端', 'オートスイッチSW1'],
  ['X5', 'シリンダ後退端', 'オートスイッチSW2'],
  ['X6', 'インバータ異常', 'インバータ異常出力（A-C接点）'],
  ['X7', 'ポンプ過負荷', 'サーマルリレーTHR（97-98）'],
  ['X8', '自動/手動', 'セレクタSS（自動でON）'],
  ['X9', 'リセット押ボタン', 'リセットPB（a接点）'],
  ['XA', 'ワーク投入センサ', '光電センサPH2（コンベア入口）'],
  ['Y20', 'コンベア運転', '中継リレーCR1 → インバータSTF'],
  ['Y21', 'シリンダ前進', '電磁弁SOL1（シングルソレノイド）'],
  ['Y22', '運転表示灯', 'PL1 緑'],
  ['Y23', '異常表示灯', 'PL2 赤'],
  ['Y24', 'ポンプ運転', '中継リレーCR2 → 電磁接触器MC1'],
  ['Y25', 'ブザー', 'BZ1'],
];

export const DEFAULT_COMMENTS = Object.fromEntries(IO_LIST.map(([d, n]) => [d, n]));

export const FAULTS = {
  startFail: '運転PBの接点不良（X0が入らない）',
  stopWireBreak: '停止PBの配線外れ（X1が常にOFF）',
  x1Flick: '停止PBの端子緩み（X1がときどき一瞬だけ切れる）',
  estopWireBreak: '非常停止の配線外れ（X2が常にOFF）',
  ph1Dirty: '到着センサPH1のレンズ汚れ（X3が入らない）',
  ph1Stuck: '到着センサPH1の光軸ズレ（X3が入りっぱなし）',
  sw4Shift: '前進端オートスイッチの位置ズレ（X4が入らない）',
  sw5Shift: '後退端オートスイッチの位置ズレ（1回押し出した後、X5が入らなくなる）',
  airLow: 'エア圧低下（シリンダが動かない）',
  cr1Fail: '中継リレーCR1のコイル断線（Y20が出てもコンベア停止）',
  invTrip: 'インバータ過電流トリップ（X6 ON）',
  thrTrip: 'ポンプのサーマルトリップ（X7 ON）',
};

export const GEOM = {
  ph2X: 0.12, ph1X: 0.76, pusherX: 0.76, endX: 1.0, workW: 0.07, convSpeed: 0.12, cylTime: 0.6,
};

let workId = 1;

export class Machine {
  constructor() { this.reset(); }

  reset() {
    this.btn = { start: false, stop: false, estop: false, reset: false, auto: true };
    this.works = [];
    this.cyl = 0;              // 0=後退端, 1=前進端
    this.belt = 0;             // ベルト表示オフセット
    this.convRunning = false;
    this.pumpRunning = false;
    this.lamps = { run: false, alarm: false, buzzer: false };
    this.autoSupply = true;
    this.spawnTimer = 1.5;
    this.spawnInterval = 4.0;
    this.count = { ok: 0, over: 0 };
    this.airOk = true;
    this.jam = false;
    this.time = 0;
    this.pushedOnce = false;   // 1回目の押出しが終わったか（振動でSWがずれる故障の再現用）
  }

  addWork() {
    if (this.works.some((w) => w.x < GEOM.workW * 1.6 && w.y < 0.3)) return false;
    this.works.push({ id: workId++, x: 0.0, y: 0, state: 'conv' });
    return true;
  }

  // 物理センサ状態（配線・故障前）
  sensors() {
    const inZone = (x0) => this.works.some((w) => w.state === 'conv' && w.y < 0.35 && Math.abs(w.x - x0) < GEOM.workW * 0.55);
    return {
      ph1: inZone(GEOM.ph1X),
      ph2: inZone(GEOM.ph2X),
      fwd: this.cyl >= 0.97,
      back: this.cyl <= 0.03,
    };
  }

  // act: { conveyor, sol, pump, lampRun, lampAlarm, buzzer, air }
  step(dt, act) {
    const s = dt / 1000;
    this.time += s;
    this.convRunning = !!act.conveyor;
    this.pumpRunning = !!act.pump;
    this.lamps.run = !!act.lampRun; this.lamps.alarm = !!act.lampAlarm; this.lamps.buzzer = !!act.buzzer;
    const air = act.air !== undefined ? act.air : 1;

    // シリンダ
    const target = act.sol ? 1 : 0;
    const v = (1 / GEOM.cylTime) * air;
    if (this.cyl < target) this.cyl = Math.min(1, this.cyl + v * s);
    else if (this.cyl > target) this.cyl = Math.max(0, this.cyl - v * s);
    if (this.cyl >= 0.97) this.pushedOnce = true;

    // ワーク供給
    if (this.autoSupply) {
      this.spawnTimer -= s;
      if (this.spawnTimer <= 0) { if (this.addWork()) this.spawnTimer = this.spawnInterval; else this.spawnTimer = 0.5; }
    }

    // コンベア搬送
    if (this.convRunning) this.belt = (this.belt + GEOM.convSpeed * s) % 1;
    const sorted = this.works.filter((w) => w.state === 'conv').sort((a, b) => b.x - a.x);
    let limitAhead = Infinity;
    for (const w of sorted) {
      if (w.y > 0.05) { limitAhead = Infinity; continue; }
      let nx = w.x + (this.convRunning ? GEOM.convSpeed * s : 0);
      // シリンダが出ているとき押出し板の手前で止まる
      if (this.cyl > 0.25 && w.x < GEOM.pusherX - GEOM.workW * 0.9) nx = Math.min(nx, GEOM.pusherX - GEOM.workW * 0.9);
      nx = Math.min(nx, limitAhead - GEOM.workW * 1.05);
      w.x = Math.max(w.x, nx);
      limitAhead = w.x;
    }
    // 押出し
    for (const w of this.works) {
      if (w.state !== 'conv') continue;
      if (Math.abs(w.x - GEOM.pusherX) < GEOM.workW * 0.6) {
        const push = this.cyl * 0.75;
        if (push > w.y) w.y = push;
        if (w.y >= 0.7) { w.state = 'ok'; w.t = 0.6; this.count.ok++; }
      }
      if (w.x > GEOM.endX + 0.02) { w.state = 'fall'; w.t = 0.6; this.count.over++; }
    }
    for (const w of this.works) if (w.state !== 'conv') { w.t -= s; if (w.state === 'ok') w.y += s * 0.6; else w.x += s * 0.2; }
    this.works = this.works.filter((w) => w.state === 'conv' || w.t > 0);
  }
}

// エディタ用の単純な配線モデル（故障注入つき）
export class SimpleWiring {
  constructor(machine) {
    this.m = machine;
    this.faults = {};
    this.invAlarm = false;
    this.thrTrip = false;
  }
  setFaults(f) {
    this.faults = { ...f };
    this.invAlarm = !!f.invTrip;
    this.thrTrip = !!f.thrTrip;
  }
  inputs() {
    const m = this.m, f = this.faults, s = m.sensors();
    return {
      X0: m.btn.start && !f.startFail,
      X1: !m.btn.stop && !f.stopWireBreak && !(f.x1Flick && m.time > 0 && (m.time % 5.3) < 0.01),   // 約5秒ごとに1スキャンだけ途切れる
      X2: !m.btn.estop && !f.estopWireBreak,
      X3: f.ph1Stuck ? true : (s.ph1 && !f.ph1Dirty),
      X4: s.fwd && !f.sw4Shift,
      X5: s.back && !(f.sw5Shift && m.pushedOnce),   // 1回目の押出しの衝撃でSWがずれる
      X6: this.invAlarm,
      X7: this.thrTrip,
      X8: m.btn.auto,
      X9: m.btn.reset,
      XA: s.ph2,
    };
  }
  actuators(Y) {
    const f = this.faults;
    // リセットボタンで、原因が取り除かれていればアラーム解除
    if (this.m.btn.reset) {
      if (!f.invTrip) this.invAlarm = false;
      if (!f.thrTrip) this.thrTrip = false;
    }
    return {
      conveyor: Y('Y20') && !f.cr1Fail && !this.invAlarm,
      sol: Y('Y21'),
      air: f.airLow ? 0 : 1,
      pump: Y('Y24') && !this.thrTrip,
      lampRun: Y('Y22'), lampAlarm: Y('Y23'), buzzer: Y('Y25'),
    };
  }
}

// PLC と装置を結合して時間を進める（テスト・ヘッドレス実行用）
export function couple(plc, wiring) {
  return function tick(dt) {
    const x = wiring.inputs();
    for (const k in x) plc.setBit(k, x[k]);
    plc.scan(dt);
    const act = wiring.actuators((d) => !!plc.getBit(d));
    wiring.m.step(dt, act);
  };
}
