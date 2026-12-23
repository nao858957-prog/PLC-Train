// ツールバー・ツリー用のアイコン（SVG）
import { h } from '../ui.js';
const PC = '<rect x="1.5" y="3" width="9" height="7" rx="1" fill="#dfe8f5" stroke="#3b4a5c"/><path d="M4 12.5h4M6 10v2.5" stroke="#3b4a5c"/>';
const CPU = '<rect x="13.5" y="6" width="5" height="10" fill="#5b636d" stroke="#2c3138"/><rect x="18.5" y="6" width="4" height="10" fill="#7a838e" stroke="#2c3138"/><path d="M15 8.5h2" stroke="#5dff7a" stroke-width="1.4"/>';
const I = {
  write: PC + CPU + '<path d="M5 19.5h10m-3.5-3 3.7 3-3.7 3" stroke="#d0271d" stroke-width="2.2"/>',
  read: PC + CPU + '<path d="M19 19.5H9m3.5-3-3.7 3 3.7 3" stroke="#1b62d0" stroke-width="2.2"/>',
  verify: PC + CPU + '<path d="M6 17.8h12M6 21.2h12M14 15.5l-4 8" stroke="#7a2fb5" stroke-width="1.7"/>',
  mon: '<circle cx="7" cy="14" r="4.5" fill="#cfe2ff" stroke="#1b4fa8" stroke-width="1.6"/><circle cx="17" cy="14" r="4.5" fill="#cfe2ff" stroke="#1b4fa8" stroke-width="1.6"/><path d="M11.5 13.5q.5-1 1 0M3 11l2-5M21 11l-2-5" stroke="#1b4fa8" stroke-width="1.6"/>',
  monstop: '<circle cx="7" cy="14" r="4.5" fill="#eee" stroke="#69737e" stroke-width="1.6"/><circle cx="17" cy="14" r="4.5" fill="#eee" stroke="#69737e" stroke-width="1.6"/><path d="M3 11l2-5M21 11l-2-5" stroke="#69737e" stroke-width="1.6"/><path d="M5 3l14 18" stroke="#d0271d" stroke-width="2.2"/>',
  edit: '<path d="M4 20l1.2-4.5L16 4.7l3.3 3.3L8.5 18.8z" fill="#ffe08a" stroke="#6b5200" stroke-width="1.3"/><path d="M14 6.8l3.3 3.3" stroke="#6b5200"/>',
  convert: '<rect x="3" y="4" width="8" height="16" fill="#d9d9d9" stroke="#555"/><rect x="14" y="4" width="8" height="16" fill="#fff" stroke="#555"/><path d="M7 12h10m-3.5-3.5L17.3 12l-3.8 3.5" stroke="#13803c" stroke-width="2.2"/>',
  conn: PC + CPU + '<path d="M6 13.5v6h12v-3.5" stroke="#e08a00" stroke-width="2.2"/>',
  diag: '<rect x="3" y="4" width="18" height="15" rx="1" fill="#5b636d" stroke="#2c3138"/><path d="M5 12h3.5l2-4.5 3 8 2-3.5H19" stroke="#5dff7a" stroke-width="1.8"/>',
  devmon: '<rect x="3" y="4" width="18" height="16" fill="#fff" stroke="#3b4a5c"/><rect x="3" y="4" width="18" height="4" fill="#b9cdea" stroke="#3b4a5c"/><path d="M3 12h18M3 16h18M9 4v16M15 4v16" stroke="#3b4a5c"/><rect x="9.5" y="12.5" width="5" height="3" fill="#1e5bff"/>',
  curchg: '<rect x="2.5" y="6" width="13" height="11" fill="#fff" stroke="#3b4a5c"/><text x="4.5" y="14.8" font-size="8" fill="#1b4fa8" font-family="monospace" stroke="none">1→0</text><path d="M13 21l1-3.2 6-6 2.2 2.2-6 6z" fill="#ffe08a" stroke="#6b5200"/>',
  wave: '<rect x="2.5" y="4" width="19" height="16" fill="#10202b" stroke="#3b4a5c"/><path d="M4 10h3V7h4v3h2V7h6v3h1.5M4 17h5v-3h6v3h5.5" stroke="#5dff7a" stroke-width="1.4"/>',
  backup: '<path d="M4 4h13l3 3v13H4z" fill="#7aa7e8" stroke="#2b4c7e"/><rect x="7" y="4" width="8" height="5" fill="#fff" stroke="#2b4c7e"/><rect x="7" y="12" width="10" height="8" fill="#fff" stroke="#2b4c7e"/><path d="M12 13v5m-2.3-2.3L12 18.3l2.3-2.6" stroke="#13803c" stroke-width="1.6"/>',
  restore: '<path d="M4 4h13l3 3v13H4z" fill="#f0b46a" stroke="#7e532b"/><rect x="7" y="4" width="8" height="5" fill="#fff" stroke="#7e532b"/><rect x="7" y="12" width="10" height="8" fill="#fff" stroke="#7e532b"/><path d="M12 19v-5m-2.3 2.3L12 13.7l2.3 2.6" stroke="#d0271d" stroke-width="1.6"/>',
  help: '<path d="M4 4h7q1 0 1 1.5Q12 4 13 4h7v14h-7q-1 0-1 1.2Q12 18 11 18H4z" fill="#fff" stroke="#3b4a5c"/><path d="M12 5.5V19M6 8h4M6 11h4M14 8h4M14 11h4" stroke="#3b4a5c"/>',
  find: '<circle cx="10" cy="10" r="6" fill="#e6f1ff" stroke="#3b4a5c" stroke-width="1.8"/><path d="M14.5 14.5L21 21" stroke="#3b4a5c" stroke-width="2.6"/>',
  undo: '<path d="M8 5L3.5 9.5 8 14M4 9.5h9q6 0 6 5.5 0 4-5 4.5" stroke="#1b62d0" stroke-width="2.2"/>',
  redo: '<path d="M16 5l4.5 4.5L16 14M20 9.5h-9q-6 0-6 5.5 0 4 5 4.5" stroke="#1b62d0" stroke-width="2.2"/>',
  folder: '<path d="M2.5 6h7l2 2.5h10V19h-19z" fill="#ffd978" stroke="#9b7414"/>',
  param: '<rect x="4" y="3" width="16" height="18" fill="#fff" stroke="#3b4a5c"/><path d="M7 8h10M7 12h10M7 16h10" stroke="#8a97a6"/><circle cx="10" cy="8" r="1.8" fill="#e08a00"/><circle cx="15" cy="12" r="1.8" fill="#e08a00"/><circle cx="9" cy="16" r="1.8" fill="#e08a00"/>',
  prg: '<rect x="3" y="4" width="18" height="16" fill="#fff" stroke="#3b4a5c"/><path d="M5 12h4M9 8.5v7M13 8.5v7M13 12h6" stroke="#1b4fa8" stroke-width="1.6"/>',
  cmt: '<path d="M3 5h18v11H11l-4 4v-4H3z" fill="#dff3e5" stroke="#13803c"/><path d="M6 9h12M6 12h8" stroke="#13803c"/>',
  mem: '<rect x="5" y="5" width="14" height="14" fill="#cfd6de" stroke="#3b4a5c"/><path d="M8 2v3M12 2v3M16 2v3M8 19v3M12 19v3M16 19v3" stroke="#3b4a5c" stroke-width="1.4"/><text x="8.6" y="15" font-size="9" fill="#223" stroke="none">D</text>',
  usb: '<path d="M12 21V5m-2.6 2.6L12 4l2.6 3.6M12 16l-5-3v-3M12 14l5-3V8" stroke="#1b62d0" stroke-width="1.8"/><circle cx="12" cy="20.5" r="2" fill="#1b62d0"/><rect x="15.4" y="5.5" width="3.2" height="3.2" fill="#1b62d0"/><circle cx="7" cy="9.3" r="1.7" fill="#1b62d0"/>',
  eth: '<rect x="4" y="5" width="16" height="13" rx="1" fill="#e9edf2" stroke="#3b4a5c"/><path d="M7 18v-6h2V9.5h6V12h2v6" fill="#2c3138" stroke="#2c3138"/><path d="M9.5 18v-3M12 18v-3M14.5 18v-3" stroke="#ffcf4a"/>',
  cpu: '<rect x="2.5" y="5" width="6" height="14" fill="#474e57" stroke="#22262b"/><rect x="8.5" y="5" width="6.5" height="14" fill="#5b636d" stroke="#22262b"/><rect x="15" y="5" width="6.5" height="14" fill="#7a838e" stroke="#22262b"/><path d="M10 8h3M10 10.5h3" stroke="#5dff7a" stroke-width="1.5"/>',
  gen: '<rect x="4" y="5" width="16" height="14" fill="#eef1f4" stroke="#8a97a6"/><path d="M8 9h8M8 12h8M8 15h5" stroke="#8a97a6"/>',
  none: '<circle cx="12" cy="12" r="7.5" fill="#fff" stroke="#8a97a6" stroke-width="1.8"/><path d="M7 17L17 7" stroke="#8a97a6" stroke-width="1.8"/>',
};
export const icon = (name, size = 22) => h('span', { class: 'ico', html: `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke-linejoin="round" stroke-linecap="round">${I[name] || ''}</svg>` });
