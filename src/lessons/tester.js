// 自動判定：仕様テスト（入力→出力の時系列チェック）と装置込みの実行テスト
import { PLC, validate, findRungs } from '../plc/plc.js';
import { Machine, SimpleWiring, couple } from '../sim/machine.js';
import { DEFAULT_COMMENTS } from '../sim/machine.js';

const name = (d) => `${d}（${DEFAULT_COMMENTS[d] || ''}）`;

export function preCheck(program) {
  const errs = validate(program).filter((e) => !e.warn);
  if (errs.length) return `変換エラーがあります：${errs[0].r + 1}行目 ${errs[0].msg}`;
  if (program.rows.some((r) => r.dirty)) return '未変換の回路があります（F4で変換してください）';
  if (!findRungs(program.rows).length) return 'プログラムが空です';
  return null;
}

// steps: {set:{X0:1}} | {wait:ms} | {press:'X0', ms?} | {expect:{Y20:1}, msg} | {note:'...'}
export function runSpec(program, steps, defaults = { X1: 1, X2: 1, X5: 1, X8: 1 }) {
  const pre = preCheck(program);
  if (pre) return { ok: false, log: [pre], fail: pre };
  const plc = new PLC();
  plc.load(program);
  const inputs = { ...defaults };
  const log = [];
  let t = 0;
  const run = (ms) => {
    for (let i = 0; i < ms; i += 10) {
      for (const k in inputs) plc.setBit(k, inputs[k]);
      plc.scan(10); t += 10;
    }
  };
  run(30);
  for (const s of steps) {
    if (s.note) log.push('▶ ' + s.note);
    if (s.set) { Object.assign(inputs, s.set); log.push(`  ${(t / 1000).toFixed(1)}s ${Object.entries(s.set).map(([k, v]) => `${k}=${v ? 'ON' : 'OFF'}`).join(', ')}`); run(20); }
    if (s.press) { inputs[s.press] = 1; run(s.ms || 100); inputs[s.press] = 0; run(50); log.push(`  ${(t / 1000).toFixed(1)}s ${name(s.press)} を押して離す`); }
    if (s.pulse) { for (let i = 0; i < (s.n || 1); i++) { inputs[s.pulse] = 1; run(60); inputs[s.pulse] = 0; run(60); } log.push(`  ${s.pulse} を ${s.n || 1} 回ON/OFF`); }
    if (s.wait) run(s.wait);
    if (s.expect) {
      for (const [d, v] of Object.entries(s.expect)) {
        const got = plc.getBit(d) ? 1 : 0;
        if (got !== (v ? 1 : 0)) {
          const msg = `✖ ${(t / 1000).toFixed(1)}s ${name(d)} は ${v ? 'ON' : 'OFF'} のはずが ${got ? 'ON' : 'OFF'} でした` + (s.msg ? `（${s.msg}）` : '');
          log.push(msg);
          return { ok: false, log, fail: msg };
        }
      }
      log.push(`  ✔ ${Object.entries(s.expect).map(([d, v]) => `${d}=${v ? 'ON' : 'OFF'}`).join(', ')}` + (s.msg ? ` … ${s.msg}` : ''));
    }
    if (s.expectWord) {
      for (const [d, v] of Object.entries(s.expectWord)) {
        const got = plc.getWord(d);
        if (got !== v) { const msg = `✖ ${d} は ${v} のはずが ${got} でした` + (s.msg ? `（${s.msg}）` : ''); log.push(msg); return { ok: false, log, fail: msg }; }
      }
      log.push(`  ✔ ${Object.entries(s.expectWord).map(([d, v]) => `${d}=${v}`).join(', ')}`);
    }
  }
  return { ok: true, log };
}

// 装置込みテスト: script [{at:ms, btn:'start', v:true}] / check(ctx) を毎tick
export function runMachine(program, { ms = 40000, faults = {}, script = [], everyTick } = {}) {
  const pre = preCheck(program);
  if (pre) return { ok: false, fail: pre, log: [pre] };
  const plc = new PLC(); plc.load(program);
  const m = new Machine(); m.autoSupply = true; m.spawnInterval = 3.5;
  const w = new SimpleWiring(m); w.setFaults(faults);
  const tick = couple(plc, w);
  const log = [];
  let t = 0, viol = null;
  const sc = [...script].sort((a, b) => a.at - b.at);
  while (t < ms) {
    while (sc.length && sc[0].at <= t) { const s = sc.shift(); m.btn[s.btn] = s.v; }
    tick(10); t += 10;
    if (everyTick && !viol) { const v = everyTick(plc, m, t); if (v) viol = `${(t / 1000).toFixed(1)}s ${v}`; }
  }
  return { plc, m, viol, log };
}
