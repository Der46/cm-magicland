// SVG 圖示 sprite（原創向量繪製，非遊戲素材）。背景地景在 lands.js。
// 道具：<use href="#i-{id}">；怪物：<use href="#m-{name}">。
// 寶箱等共用造型透過 CSS 自訂屬性（--c1 / --c2）在 <use> 內換色。

import { lands } from './lands.js';

const chestBase = `
  <symbol id="chest-base" viewBox="0 0 32 32">
    <path d="M4 14q0-8 12-8t12 8z" fill="var(--c1)" stroke="#2b1606" stroke-width="1.2"/>
    <rect x="4" y="14" width="24" height="13" rx="2" fill="var(--c1)" stroke="#2b1606" stroke-width="1.2"/>
    <path d="M4 14h24" stroke="#2b1606" stroke-width="1.2"/>
    <rect x="9" y="6.6" width="3" height="20.4" fill="var(--c2)"/>
    <rect x="20" y="6.6" width="3" height="20.4" fill="var(--c2)"/>
    <rect x="13.5" y="12" width="5" height="6" rx="1" fill="var(--c2)" stroke="#2b1606" stroke-width="1"/>
    <circle cx="16" cy="15" r="1" fill="#2b1606"/>
    <path d="M6 9.5q4-2.5 9-2.8" stroke="#fff" stroke-opacity=".35" stroke-width="1.4" fill="none" stroke-linecap="round"/>
  </symbol>`;

const crown = (y = 0) => `<path transform="translate(0 ${y})" d="M9 6l2.5 3 4.5-5 4.5 5L23 6l-1 6H10z" fill="#ffd23f" stroke="#8a5a00" stroke-width="1"/>`;

const chest = (id, c1, c2, extra = '') => `
  <symbol id="i-${id}" viewBox="0 0 32 32">
    <use href="#chest-base" style="--c1:${c1};--c2:${c2}"/>${extra}
  </symbol>`;

const card = (id, c1, c2, inner) => `
  <symbol id="i-${id}" viewBox="0 0 32 32">
    <rect x="7" y="3" width="18" height="26" rx="3" fill="${c1}" stroke="${c2}" stroke-width="1.6" transform="rotate(8 16 16)"/>
    <rect x="9.5" y="6" width="13" height="20" rx="2" fill="none" stroke="#fff" stroke-opacity=".5" transform="rotate(8 16 16)"/>
    <g transform="rotate(8 16 16)">${inner}</g>
  </symbol>`;

const star = (cx, cy, r, fill) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    return `${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`;
  }).join(' ');
  return `<polygon points="${pts}" fill="${fill}"/>`;
};

const items = `
  <symbol id="i-energy" viewBox="0 0 32 32">
    <rect x="12" y="2.5" width="8" height="5" rx="1.2" fill="#a0612b"/>
    <path d="M12.5 7.5h7v4.5l7 8.5a7 7 0 0 1-5.5 10h-10a7 7 0 0 1-5.5-10l7-8.5z" fill="#d9f2ff" fill-opacity=".35" stroke="#bfe6ff" stroke-width="1.2"/>
    <path d="M7.2 20.5h17.6a7 7 0 0 1-3.8 9.5h-10a7 7 0 0 1-3.8-9.5z" fill="#3b82f6"/>
    <path d="M17 14l-4 7h3l-1 5 4.5-7h-3z" fill="#ffe14d"/>
  </symbol>

  <symbol id="i-bomb" viewBox="0 0 32 32">
    <circle cx="14" cy="19" r="10" fill="#1f2937" stroke="#000" stroke-width="1"/>
    <circle cx="10.5" cy="15.5" r="3" fill="#fff" fill-opacity=".25"/>
    <rect x="17.5" y="6.5" width="6" height="5" rx="1" transform="rotate(40 20.5 9)" fill="#6b7280"/>
    <path d="M23 6q2-3 4-2" stroke="#a16207" stroke-width="1.6" fill="none"/>
    ${star(27.5, 4, 3.2, '#fbbf24')}
  </symbol>

  <symbol id="i-cannon" viewBox="0 0 32 32">
    <rect x="5" y="9" width="21" height="9" rx="4.5" transform="rotate(-20 15 13)" fill="#475569" stroke="#0f172a" stroke-width="1"/>
    <ellipse cx="25.5" cy="9" rx="2.2" ry="4" transform="rotate(-20 25.5 9)" fill="#0f172a"/>
    <path d="M6 22h14l2 6H4z" fill="#92400e" stroke="#451a03" stroke-width="1"/>
    <circle cx="10" cy="25" r="4" fill="#b45309" stroke="#451a03" stroke-width="1.2"/>
    <circle cx="10" cy="25" r="1.2" fill="#451a03"/>
  </symbol>

  <symbol id="i-rustyKey" viewBox="0 0 32 32">
    <circle cx="10" cy="10" r="6.5" fill="none" stroke="#b86b3a" stroke-width="3.2"/>
    <path d="M14.5 14.5L27 27M21 21l3-3M24.5 24.5l3-3" stroke="#b86b3a" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="10" cy="10" r="2.2" fill="#e8a46f"/>
  </symbol>

  <symbol id="i-goldKey" viewBox="0 0 32 32">
    <circle cx="10" cy="10" r="6.5" fill="none" stroke="#e0a800" stroke-width="3.2"/>
    <path d="M14.5 14.5L27 27M21 21l3-3M24.5 24.5l3-3" stroke="#e0a800" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M10 6l3 4-3 4-3-4z" fill="#ec4899" stroke="#fff" stroke-width=".6"/>
  </symbol>

  ${chest('chest', '#9a5b2b', '#f2c14e')}
  ${chest('purpleChest', '#7c3aed', '#f2c14e')}
  ${chest('lightningChest', '#2563eb', '#cbd5e1', `<path d="M17 13l-3 5h2.5l-1 4 3.5-5.5H16.5z" fill="#ffe14d"/>`)}
  ${chest('jesterChest', '#dc2626', '#facc15', `<path d="M8 6l3 4 5-6 5 6 3-4-1 6H9z" fill="#22c55e" stroke="#14532d" stroke-width=".8"/><circle cx="8" cy="5.5" r="1.4" fill="#facc15"/><circle cx="16" cy="3.5" r="1.4" fill="#facc15"/><circle cx="24" cy="5.5" r="1.4" fill="#facc15"/>`)}
  ${chest('blueCrownChest', '#1d4ed8', '#f2c14e', crown(-1))}
  ${chest('redCrownChest', '#be123c', '#f2c14e', crown(-1))}
  ${chest('royalChest', '#6d28d9', '#fbbf24', crown(-1) + `<circle cx="16" cy="22.5" r="1.6" fill="#ec4899"/>`)}
  ${chest('seasonChest', '#0f766e', '#fde68a', star(16, 22.5, 3, '#fde68a'))}

  <symbol id="i-thunderCoin" viewBox="0 0 32 32">
    <circle cx="16" cy="16" r="13" fill="#7e22ce" stroke="#facc15" stroke-width="2.5"/>
    <circle cx="16" cy="16" r="9.5" fill="#a855f7"/>
    <path d="M17.5 7l-6 10h4.5l-1.5 8 6.5-10.5H16.5z" fill="#fff"/>
  </symbol>

  ${card('goldCard', '#f5b81c', '#8a5a00', star(16, 16, 6, '#fff7d6'))}
  ${card('blueCard', '#3b82f6', '#1e3a8a', star(16, 16, 6, '#dbeafe'))}
  ${card('jokerCard', '#f8fafc', '#7c3aed', `<path d="M10 13l2.5 3 3.5-6 3.5 6 2.5-3-1 7h-10z" fill="#ec4899"/><circle cx="10" cy="12.5" r="1.3" fill="#22c55e"/><circle cx="16" cy="9.5" r="1.3" fill="#3b82f6"/><circle cx="22" cy="12.5" r="1.3" fill="#f59e0b"/>`)}

  <symbol id="i-bunnyCoin" viewBox="0 0 32 32">
    <circle cx="16" cy="17" r="13" fill="#f5b81c" stroke="#a16207" stroke-width="1.6"/>
    <circle cx="16" cy="17" r="10" fill="#fcd34d"/>
    <ellipse cx="13" cy="11" rx="2" ry="5" fill="#fff"/>
    <ellipse cx="19" cy="11" rx="2" ry="5" fill="#fff"/>
    <circle cx="16" cy="19" r="5.5" fill="#fff"/>
    <circle cx="14" cy="18.5" r=".9" fill="#1f2937"/><circle cx="18" cy="18.5" r=".9" fill="#1f2937"/>
    <ellipse cx="16" cy="21" rx="1" ry=".7" fill="#f472b6"/>
  </symbol>

  <symbol id="i-gems" viewBox="0 0 32 32">
    <path d="M9 5h14l6 8-13 15L3 13z" fill="#ec4899" stroke="#831843" stroke-width="1"/>
    <path d="M3 13h26M9 5l4 8 3 15M23 5l-4 8-3 15M13 13l3-8 3 8" stroke="#fbcfe8" stroke-width=".9" fill="none"/>
  </symbol>


  <!-- 網站 Logo：魔法城堡 -->
  <symbol id="i-castle" viewBox="0 0 32 32">
    <rect x="1" y="1" width="30" height="30" rx="7" fill="#33277a"/>
    <circle cx="24" cy="8" r="2.2" fill="#fde68a"/>
    <path d="M1 25q15-4 30 0v-0 1a5 5 0 0 1-5 5H6a5 5 0 0 1-5-5z" fill="#c9d8f8"/>
    <rect x="9" y="14" width="14" height="12" fill="#cbd5e1" stroke="#334155" stroke-width=".8"/>
    <path d="M9 14v-2h2v2h2.5v-2h2v2h2.5v-2h2v2h1" fill="none" stroke="#334155" stroke-width=".8"/>
    <rect x="9" y="12" width="2" height="2" fill="#cbd5e1"/><rect x="13.5" y="12" width="2" height="2" fill="#cbd5e1"/><rect x="18" y="12" width="2" height="2" fill="#cbd5e1"/>
    <rect x="4.5" y="11" width="5" height="15" fill="#e2e8f0" stroke="#334155" stroke-width=".8"/>
    <rect x="22.5" y="11" width="5" height="15" fill="#e2e8f0" stroke="#334155" stroke-width=".8"/>
    <path d="M3.8 11.2L7 5l3.2 6.2zM21.8 11.2L25 5l3.2 6.2z" fill="#7c3aed" stroke="#3b0764" stroke-width=".8" stroke-linejoin="round"/>
    <rect x="13" y="7" width="6" height="7" fill="#e2e8f0" stroke="#334155" stroke-width=".8"/>
    <path d="M12.2 7.2L16 1.8l3.8 5.4z" fill="#7c3aed" stroke="#3b0764" stroke-width=".8" stroke-linejoin="round"/>
    <path d="M16 2V.6l2.6.8L16 2.2z" fill="#f5b81c"/>
    <path d="M7 5V3.4l2 .7L7 4.8zM25 5V3.4l2 .7-2 .7z" fill="#f5b81c"/>
    <path d="M13.5 26v-4a2.5 2.5 0 0 1 5 0v4z" fill="#78350f" stroke="#334155" stroke-width=".8"/>
    <rect x="15.2" y="9" width="1.6" height="2.4" rx=".8" fill="#f5b81c"/>
    <rect x="6.2" y="15" width="1.6" height="2.4" rx=".8" fill="#f5b81c"/><rect x="24.2" y="15" width="1.6" height="2.4" rx=".8" fill="#f5b81c"/>
  </symbol>

  <symbol id="i-mystery" viewBox="0 0 32 32">
    <defs><linearGradient id="rainbow" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f472b6"/><stop offset=".35" stop-color="#facc15"/>
      <stop offset=".7" stop-color="#4ade80"/><stop offset="1" stop-color="#60a5fa"/></linearGradient></defs>
    <path d="M10 11a6 6 0 1 1 9 5c-2 1.2-3 2.3-3 4.5" stroke="url(#rainbow)" stroke-width="4.2" fill="none" stroke-linecap="round"/>
    <circle cx="16" cy="26.5" r="2.4" fill="#60a5fa"/>
  </symbol>

  <symbol id="i-flag" viewBox="0 0 32 32">
    <path d="M8 3v26" stroke="#78350f" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M9 4h16l-4 6 4 6H9z" fill="#ef4444" stroke="#7f1d1d" stroke-width="1"/>
  </symbol>

  <symbol id="i-blueKey" viewBox="0 0 32 32">
    <circle cx="10" cy="10" r="6.5" fill="none" stroke="#38bdf8" stroke-width="3.2"/>
    <path d="M14.5 14.5L27 27M21 21l3-3M24.5 24.5l3-3" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="10" cy="10" r="2.2" fill="#bae6fd"/>
  </symbol>

  <symbol id="i-tree" viewBox="0 0 32 32">
    <rect x="14" y="20" width="4" height="9" rx="1" fill="#92400e"/>
    <circle cx="16" cy="12" r="8" fill="#16a34a"/>
    <circle cx="10.5" cy="16" r="5.5" fill="#15803d"/><circle cx="21.5" cy="16" r="5.5" fill="#15803d"/>
    <circle cx="13" cy="9.5" r="2.4" fill="#4ade80" fill-opacity=".55"/>
  </symbol>

  <symbol id="i-potion" viewBox="0 0 32 32">
    <rect x="13" y="2.5" width="6" height="4.5" rx="1" fill="#a0612b"/>
    <path d="M13.5 7h5v4.6a9.5 9.5 0 1 1-5 0z" fill="#ede9fe" fill-opacity=".3" stroke="#ddd6fe" stroke-width="1.2"/>
    <path d="M7 20.5a9 9 0 0 0 18 0z" fill="#8b5cf6"/>
    <circle cx="12.5" cy="17" r="1.6" fill="#fff" fill-opacity=".6"/>
  </symbol>

  ${chest('energyChest', '#15803d', '#f2c14e', `<path d="M17 13l-3 5h2.5l-1 4 3.5-5.5H16.5z" fill="#ffe14d"/>`)}
  ${chest('ghostChest', '#6d5bb5', '#cfc6f5', '<path d="M10 29v-9a6 6 0 0 1 12 0v9l-2-2-2 2-2-2-2 2-2-2z" fill="#f5f3ff" stroke="#2b1606" stroke-width="1"/><circle cx="14" cy="20.5" r="1.2" fill="#2b1606"/><circle cx="18" cy="20.5" r="1.2" fill="#2b1606"/>')}

  <!-- 攻略重點用的圖示 -->
  <symbol id="i-scroll" viewBox="0 0 32 32">
    <rect x="7" y="6" width="18" height="20" rx="1.5" fill="#e8d5b0" stroke="#92400e" stroke-width="1.2"/>
    <rect x="5" y="4" width="22" height="4" rx="2" fill="#c8a978" stroke="#92400e" stroke-width="1"/>
    <rect x="5" y="24" width="22" height="4" rx="2" fill="#c8a978" stroke="#92400e" stroke-width="1"/>
    <path d="M11 12h10M11 16h10M11 20h6" stroke="#92400e" stroke-width="1.4" stroke-linecap="round"/>
  </symbol>

  <symbol id="i-gift" viewBox="0 0 32 32">
    <rect x="5" y="13" width="22" height="15" rx="2" fill="#e5484d"/>
    <rect x="4" y="9" width="24" height="6" rx="1.5" fill="#f87171"/>
    <rect x="14.5" y="9" width="3" height="19" fill="#fde047"/>
    <path d="M16 9c-2-5-8-5-7-1 1 2 5 1 7 1zM16 9c2-5 8-5 7-1-1 2-5 1-7 1z" fill="#fde047"/>
  </symbol>

  <symbol id="i-vase" viewBox="0 0 32 32">
    <path d="M12 4h8v3c0 2 6 5 6 12a10 10 0 0 1-20 0c0-7 6-10 6-12z" fill="#60a5fa" stroke="#1e3a8a" stroke-width="1.2"/>
    <path d="M8 17h16" stroke="#fde047" stroke-width="2"/>
    <circle cx="16" cy="23" r="2.2" fill="#fde047"/>
  </symbol>

  <symbol id="i-choose" viewBox="0 0 32 32" fill="none" stroke="#2dd4bf" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M16 28V17L8 7M16 17l8-10"/><path d="M6 12V6h6M26 12V6h-6"/>
  </symbol>

  <symbol id="i-table" viewBox="0 0 32 32">
    <rect x="4" y="6" width="24" height="20" rx="2" fill="#e8d5b0" stroke="#92400e" stroke-width="1.2"/>
    <path d="M4 12h24M4 19h24M12 6v20M20 6v20" stroke="#92400e" stroke-width="1.2"/>
    <rect x="4.6" y="6.6" width="22.8" height="5" fill="#c8a978"/>
  </symbol>

  <symbol id="i-door" viewBox="0 0 32 32">
    <path d="M7 28V13a9 9 0 0 1 18 0v15z" fill="#92400e" stroke="#451a03" stroke-width="1.2"/>
    <path d="M16 4v24M7 15h18M7 22h18" stroke="#451a03" stroke-width="1"/>
    <circle cx="20.5" cy="19" r="3" fill="#1f2937"/><path d="M22 16.5q1.5-2 3-1" stroke="#f59e0b" stroke-width="1.2" fill="none"/>
  </symbol>

  <symbol id="i-levelup" viewBox="0 0 32 32">
    <rect x="9" y="20" width="3.5" height="9" rx="1" fill="#92400e"/>
    <circle cx="10.75" cy="14" r="7" fill="#16a34a"/><circle cx="7" cy="17" r="4.5" fill="#15803d"/><circle cx="14.5" cy="17" r="4.5" fill="#15803d"/>
    <path d="M25 27V9M20 14l5-5 5 5" stroke="#2dd4bf" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </symbol>

  <symbol id="i-map" viewBox="0 0 32 32">
    <path d="M4 8l8-3 8 3 8-3v19l-8 3-8-3-8 3z" fill="#e8d5b0" stroke="#92400e" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M12 5v19M20 8v19" stroke="#92400e" stroke-width="1"/>
    <path d="M7 21q4-7 8-4t9-7" stroke="#e5484d" stroke-width="1.6" stroke-dasharray="2 2" fill="none"/>
    <path d="M23 7v5M23 7h4l-1 1.5 1 1.5h-4" fill="#e5484d" stroke="#e5484d" stroke-width=".8"/>
  </symbol>

  <symbol id="i-swords" viewBox="0 0 32 32" stroke-linecap="round">
    <path d="M7 5l15 15M25 5L10 20" stroke="#cbd5e1" stroke-width="3"/>
    <path d="M19 23l4-4M13 23l-4-4" stroke="#f59e0b" stroke-width="3"/>
    <path d="M22 22l4 4M10 22l-4 4" stroke="#92400e" stroke-width="3"/>
  </symbol>

  <!-- 介面用線條圖示（跟著文字顏色） -->
  <symbol id="u-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>
  </symbol>
  <symbol id="u-prev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></symbol>
  <symbol id="u-next" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></symbol>`;

/* ---------- 攻略重點的小場景（160×100；只用數字與符號，不放文字，避免翻譯問題） ---------- */
const flagPin = (x, y) =>
  `<path d="M${x} ${y}v-18" stroke="#d6c4a0" stroke-width="2"/><path d="M${x + 1} ${y - 18}h13l-4 5 4 5h-13z" fill="#e5484d"/>`;

const scenes = `
  <!-- 1. 先走主線紅旗：走到第三區盡頭，銅鑰匙剛好 5 把 = 火藥門 -->
  <symbol id="s-route1" viewBox="0 0 160 100">
    <rect width="160" height="100" rx="10" fill="#0f2e2b"/>
    <path d="M0 78q40-10 80-4t80-6v32H0z" fill="#1c3d2b"/>
    <path d="M12 80C40 60 60 84 88 66S118 54 128 56" stroke="#e8d5b0" stroke-width="2.5" fill="none" stroke-dasharray="2 7" stroke-linecap="round"/>
    ${flagPin(34, 70)}${flagPin(66, 74)}${flagPin(96, 62)}
    <use href="#i-door" x="118" y="30" width="36" height="36"/>
    <use href="#i-rustyKey" x="104" y="8" width="20" height="20"/>
    <text x="126" y="23" font-family="Baloo 2, sans-serif" font-size="13" font-weight="600" fill="#fde2df">×5</text>
  </symbol>

  <!-- 2. 炸彈被門擋住：先跳過，樹升級後再回頭拿 -->
  <symbol id="s-route2" viewBox="0 0 160 100">
    <rect width="160" height="100" rx="10" fill="#0f2e2b"/>
    <path d="M0 80q40-8 80-4t80-6v30H0z" fill="#1c3d2b"/>
    <use href="#i-door" x="14" y="40" width="34" height="34"/>
    <use href="#i-bomb" x="48" y="48" width="26" height="26"/>
    <path d="M30 36Q70 0 112 38" stroke="#e8d5b0" stroke-width="2.5" fill="none" stroke-dasharray="2 7" stroke-linecap="round"/>
    <path d="M106 32l7 7-9 2" stroke="#e8d5b0" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <use href="#i-levelup" x="110" y="40" width="40" height="40"/>
    <path d="M114 88Q90 98 70 80" stroke="#2dd4bf" stroke-width="2" fill="none" stroke-dasharray="3 4" stroke-linecap="round"/>
    <path d="M76 78l-7 2 3 7" stroke="#2dd4bf" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </symbol>

  <!-- 3. 第三區先處理帶銅鑰匙的怪與火藥門，再推主線 -->
  <symbol id="s-route3" viewBox="0 0 160 100">
    <rect width="160" height="100" rx="10" fill="#0f2e2b"/>
    <path d="M0 80q40-8 80-4t80-6v30H0z" fill="#1c3d2b"/>
    <use href="#m-maskPriest" x="6" y="26" width="48" height="48"/>
    <use href="#i-rustyKey" x="42" y="20" width="18" height="18"/>
    <use href="#i-door" x="66" y="36" width="34" height="34"/>
    <g stroke="#4cc38a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 84l4 4 8-9"/><path d="M76 84l4 4 8-9"/>
    </g>
    <path d="M106 58h26" stroke="#e8d5b0" stroke-width="2.5" stroke-dasharray="2 6" stroke-linecap="round"/>
    <path d="M128 52l7 6-7 6" stroke="#e8d5b0" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${flagPin(144, 70)}
  </symbol>

  <!-- 怪物版提醒：不先解炸彈紅旗，樹會差 2–4 級 -->
  <symbol id="s-tree-gap" viewBox="0 0 160 100">
    <rect width="160" height="100" rx="10" fill="#0f2e2b"/>
    <use href="#i-tree" x="18" y="18" width="64" height="64"/>
    <path d="M100 30v34M92 56l8 8 8-8" stroke="#e5484d" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="118" y="54" font-family="Baloo 2, sans-serif" font-size="16" font-weight="600" fill="#fde2df">2–4</text>
    <text x="118" y="70" font-family="Baloo 2, sans-serif" font-size="11" fill="#c9a8a5">Lv</text>
  </symbol>`;

/* ---------- 首頁路線圖（夜晚的島嶼、紅旗路線） ---------- */
const heroMap = `
  <symbol id="hero-map" viewBox="0 0 560 400">
    <rect width="560" height="400" rx="20" fill="#1c2f66"/>
    <path d="M40 70q50 4 80-6M380 360q60-6 120 2M440 60q40-4 80 4" stroke="#4a68b8" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M70 330q-40-60 10-130 30-50 20-90 40-50 120-40 70 0 120-30 80-30 140 20 50 40 30 110 40 60-10 130-60 70-190 60-150-10-230-30z" fill="#1c3d2b" stroke="#3b5a3a" stroke-width="3"/>
    <g fill="#163222">
      <circle cx="130" cy="150" r="22"/><circle cx="155" cy="135" r="18"/><circle cx="250" cy="110" r="20"/>
      <circle cx="420" cy="140" r="24"/><circle cx="445" cy="160" r="18"/><circle cx="160" cy="300" r="20"/>
      <circle cx="300" cy="320" r="22"/><circle cx="330" cy="305" r="16"/>
    </g>
    <path d="M430 250q40 10 50 50-30 20-70 0 0-30 20-50z" fill="#3a1d14"/>
    <path d="M440 268q20 6 26 26-16 8-36 0 0-16 10-26z" fill="#ea580c" fill-opacity=".85"/>
    <path d="M110 320C150 270 120 230 180 215S270 240 300 200 330 140 390 150 470 200 450 250"
      stroke="#e8d5b0" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="2 12"/>
    <g>
      <path d="M180 215v-30" stroke="#d6c4a0" stroke-width="3"/><path d="M181 186h22l-6 8 6 8h-22z" fill="#ef4444"/>
      <path d="M300 200v-30" stroke="#d6c4a0" stroke-width="3"/><path d="M301 171h22l-6 8 6 8h-22z" fill="#ef4444"/>
      <path d="M390 150v-30" stroke="#d6c4a0" stroke-width="3"/><path d="M391 121h22l-6 8 6 8h-22z" fill="#ef4444"/>
      <path d="M450 250v-30" stroke="#d6c4a0" stroke-width="3"/><path d="M451 221h22l-6 8 6 8h-22z" fill="#ef4444"/>
    </g>
    <g font-family="Baloo 2, sans-serif" font-size="15" font-weight="600" fill="#0b2426" text-anchor="middle">
      <circle cx="110" cy="320" r="12" fill="#e8d5b0"/><text x="110" y="325">2</text>
      <circle cx="180" cy="215" r="12" fill="#e8d5b0"/><text x="180" y="220">3</text>
      <circle cx="300" cy="200" r="12" fill="#e8d5b0"/><text x="300" y="205">4</text>
      <circle cx="450" cy="250" r="12" fill="#e8d5b0"/><text x="450" y="255">5</text>
    </g>
    <use href="#g-waterfall" x="350" y="160" width="60" height="48"/>
    <use href="#i-castle" x="250" y="40" width="56" height="56"/>
    <circle cx="500" cy="60" r="12" fill="#fde68a" fill-opacity=".85"/>
  </symbol>`;

/* ---------- 怪物（64×64，原創 Q 版造型） ---------- */
const monsters = `
  <!-- 部落酋長：金色面具頭盔、紅羽毛、權杖 -->
  <symbol id="m-chief" viewBox="0 0 64 64">
    <path d="M50 10v46" stroke="#a16207" stroke-width="3" stroke-linecap="round"/>
    <circle cx="50" cy="9" r="5" fill="#facc15" stroke="#854d0e" stroke-width="1.2"/>
    <path d="M14 58q0-20 18-20t18 20z" fill="#b45309" stroke="#431407" stroke-width="1.5"/>
    <path d="M22 48h20l-2 10H24z" fill="#65a30d"/>
    <path d="M18 32q0-20 14-20t14 20q0 8-14 8t-14-8z" fill="#facc15" stroke="#854d0e" stroke-width="1.6"/>
    <path d="M22 18q10-6 20 0" stroke="#ef4444" stroke-width="3" fill="none"/>
    <path d="M32 12q-2-8 3-10 1 6-3 10z" fill="#ef4444"/>
    <path d="M23 26h7v4h-7zM34 26h7v4h-7z" fill="#1f2937"/>
    <circle cx="26.5" cy="28" r="1.3" fill="#fde047"/><circle cx="37.5" cy="28" r="1.3" fill="#fde047"/>
    <rect x="25" y="33" width="14" height="4" rx="1" fill="#7c2d12"/>
    <path d="M27 33v4M30 33v4M33 33v4M36 33v4" stroke="#fef3c7" stroke-width="1"/>
  </symbol>

  <!-- 獵面祭司：紫色長袍、大金面具、葉子頭飾 -->
  <symbol id="m-maskPriest" viewBox="0 0 64 64">
    <path d="M12 60q2-26 20-26t20 26z" fill="#7e22ce" stroke="#3b0764" stroke-width="1.5"/>
    <path d="M26 40h12l-2 20h-8z" fill="#c026d3"/>
    <path d="M16 18q4-12 16-14 12 2 16 14" fill="#16a34a" stroke="#14532d" stroke-width="1.4"/>
    <path d="M14 20l-4-8 8 4zM50 20l4-8-8 4zM22 8l-2-7 6 5zM42 8l2-7-6 5z" fill="#22c55e"/>
    <ellipse cx="32" cy="24" rx="13" ry="15" fill="#f59e0b" stroke="#78350f" stroke-width="1.6"/>
    <path d="M23 20q4-3 7 0M34 20q4-3 7 0" stroke="#78350f" stroke-width="2" fill="none"/>
    <ellipse cx="26.5" cy="23" rx="2.6" ry="2" fill="#1f2937"/><ellipse cx="37.5" cy="23" rx="2.6" ry="2" fill="#1f2937"/>
    <circle cx="26.5" cy="23" r="1" fill="#facc15"/><circle cx="37.5" cy="23" r="1" fill="#facc15"/>
    <path d="M25 31q7 5 14 0q-2 6-7 6t-7-6z" fill="#7c2d12"/>
    <path d="M28 32v3M32 33v3M36 32v3" stroke="#fef3c7" stroke-width="1.2"/>
    <path d="M32 9v4" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round"/>
  </symbol>

  <!-- 被綠的恰吉：綠色石像、藤蔓、紅眼 -->
  <symbol id="m-vineChucky" viewBox="0 0 64 64">
    <path d="M6 30l8-4 2 14-8 4zM58 30l-8-4-2 14 8 4z" fill="#3f6212" stroke="#1a2e05" stroke-width="1.2"/>
    <path d="M12 60V36q0-8 8-8h24q8 0 8 8v24z" fill="#4d7c0f" stroke="#1a2e05" stroke-width="1.6"/>
    <path d="M14 10h36l2 18H12z" fill="#65a30d" stroke="#1a2e05" stroke-width="1.6"/>
    <path d="M14 10l4-6h28l4 6" fill="#3f6212" stroke="#1a2e05" stroke-width="1.4"/>
    <path d="M20 17h9l-2 4h-7zM35 17h9v4h-7z" fill="#111827"/>
    <circle cx="24" cy="19" r="1.8" fill="#ef4444"/><circle cx="40" cy="19" r="1.8" fill="#ef4444"/>
    <rect x="22" y="23" width="20" height="9" rx="2" fill="#7f1d1d" stroke="#1a2e05" stroke-width="1.2"/>
    <path d="M24 23v4M28 23v4M32 23v4M36 23v4M40 23v4" stroke="#fef3c7" stroke-width="1.3"/>
    <path d="M10 14q6 6 2 14q-4 8 4 14M54 14q-6 6-2 14q4 8-4 14" stroke="#22c55e" stroke-width="2.4" fill="none"/>
    <circle cx="12" cy="24" r="2" fill="#4ade80"/><circle cx="52" cy="22" r="2" fill="#4ade80"/>
    <circle cx="16" cy="42" r="2" fill="#4ade80"/><circle cx="48" cy="40" r="2" fill="#4ade80"/>
  </symbol>

  <!-- 熔岩怪：暗色岩石身體、橘色裂紋、發光眼睛 -->
  <symbol id="m-lavaMonster" viewBox="0 0 64 64">
    <path d="M4 44q-2-10 8-14l4 18q-8 4-12-4zM60 44q2-10-8-14l-4 18q8 4 12-4z" fill="#3b1f1a" stroke="#120806" stroke-width="1.4"/>
    <path d="M12 58q-4-14 2-24 2-14 12-20 6-4 12 0 10 6 12 20 6 10 2 24z" fill="#4a2a22" stroke="#120806" stroke-width="1.8"/>
    <path d="M22 16l-4-8 8 4zM42 16l4-8-8 4z" fill="#3b1f1a" stroke="#120806" stroke-width="1"/>
    <path d="M18 38l6 4 4-6 6 5 5-4 6 3M24 50l4-4 6 4 4-3M26 22l3 4" stroke="#f97316" stroke-width="2" fill="none" stroke-linejoin="round"/>
    <path d="M22 26l7 2-1 3-6-1zM42 26l-7 2 1 3 6-1z" fill="#fde047"/>
    <circle cx="26" cy="29" r="5" fill="#f97316" fill-opacity=".25"/><circle cx="38" cy="29" r="5" fill="#f97316" fill-opacity=".25"/>
    <path d="M26 34q6 4 12 0" stroke="#fb923c" stroke-width="2" fill="none" stroke-linecap="round"/>
  </symbol>

  <!-- 獨眼怪：米色圓胖身體、單眼、角、大錘 -->
  <symbol id="m-cyclops" viewBox="0 0 64 64">
    <path d="M52 22v34" stroke="#78350f" stroke-width="3.2" stroke-linecap="round"/>
    <rect x="44" y="12" width="16" height="11" rx="2" fill="#64748b" stroke="#1e293b" stroke-width="1.4"/>
    <ellipse cx="30" cy="40" rx="20" ry="20" fill="#e7cfa0" stroke="#78350f" stroke-width="1.8"/>
    <path d="M14 48q16 8 32 0v8q-16 6-32 0z" fill="#92400e"/>
    <path d="M30 20l-3-10 6 1z" fill="#f5f5f4" stroke="#78350f" stroke-width="1"/>
    <circle cx="30" cy="33" r="9" fill="#fff" stroke="#78350f" stroke-width="1.6"/>
    <circle cx="31" cy="34" r="4.5" fill="#2563eb"/><circle cx="31" cy="34" r="2.2" fill="#0f172a"/>
    <circle cx="29.5" cy="32.5" r="1" fill="#fff"/>
    <path d="M22 24q8-5 16 0" stroke="#78350f" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M22 45q8 5 16 0" stroke="#78350f" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M26 46l1.5 3 1.5-2.6M33 46l1.5 3 1.5-2.6" fill="#fff"/>
  </symbol>`;

/* ---------- 大門場景（80×64，原創；首頁路線圖使用） ---------- */
const gates = `
  <!-- 島嶼 3、4：石雕瀑布門 -->
  <symbol id="g-waterfall" viewBox="0 0 80 64">
    <rect width="80" height="64" rx="6" fill="#14532d"/>
    <path d="M0 10q8-8 16 0t16-2 16 2 16-2 16 2v-10H0z" fill="#166534"/>
    <rect x="8" y="12" width="64" height="46" rx="4" fill="#78716c" stroke="#292524" stroke-width="1.4"/>
    <path d="M8 22h64M8 34h16M56 34h16M8 46h16M56 46h16" stroke="#57534e" stroke-width="1"/>
    <rect x="22" y="3" width="36" height="14" rx="3" fill="#a8a29e" stroke="#292524" stroke-width="1.2"/>
    <rect x="28" y="7" width="6" height="4" rx="1" fill="#292524"/><rect x="46" y="7" width="6" height="4" rx="1" fill="#292524"/>
    <rect x="35" y="12" width="10" height="3" rx="1" fill="#57534e"/>
    <circle cx="15" cy="28" r="4" fill="#a8a29e" stroke="#292524"/><circle cx="65" cy="28" r="4" fill="#a8a29e" stroke="#292524"/>
    <path d="M26 58V24q14-8 28 0v34z" fill="#0ea5e9" stroke="#292524" stroke-width="1.2"/>
    <path d="M31 26v28M36 24v32M41 24v32M46 25v30M50 26v28" stroke="#e0f2fe" stroke-width="1.4" stroke-dasharray="5 3"/>
    <ellipse cx="40" cy="58" rx="20" ry="4" fill="#38bdf8"/>
    <ellipse cx="40" cy="57" rx="14" ry="2" fill="#e0f2fe" fill-opacity=".7"/>
    <path d="M4 60q4-10 10-6M76 60q-4-10-10-6M6 20q4 4 2 10M74 20q-4 4-2 10" stroke="#22c55e" stroke-width="2.2" fill="none"/>
    <circle cx="10" cy="56" r="2" fill="#f472b6"/><circle cx="70" cy="56" r="2" fill="#facc15"/>
  </symbol>`;

/* ---------- 各島主題場景（7 島版；v7.js 的 scene） ---------- */
const isleScenes = `
  <symbol id="sakura-bloom" viewBox="0 0 20 20">
    <g fill="currentColor"><circle cx="10" cy="5" r="4"/><circle cx="15" cy="9" r="4"/><circle cx="13" cy="15" r="4"/><circle cx="7" cy="15" r="4"/><circle cx="5" cy="9" r="4"/></g>
    <circle cx="10" cy="10.5" r="2.4" fill="#be185d"/>
  </symbol>
  <!-- 第 3 島：日式庭園（五重塔、鳥居、櫻花、錦鯉池、紅橋） -->
  <symbol id="s-isle-sakura" viewBox="0 0 640 200">
    <rect width="640" height="200" fill="#12505a"/>
    <path d="M0 40q20-6 40 0M560 24q24-7 48 0M20 176q18-5 36 0M590 168q18-5 36 0" stroke="#3f8f97" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M44 200Q18 130 62 84 150 34 300 46T560 60Q632 100 604 200z" fill="#2f5b3a"/>
    <!-- 石板路 -->
    <path d="M210 200C190 160 250 146 330 150S500 150 506 118 440 92 372 92 236 108 214 82" stroke="#b9ab98" stroke-width="22" fill="none" stroke-linecap="round"/>
    <path d="M210 200C190 160 250 146 330 150S500 150 506 118 440 92 372 92 236 108 214 82" stroke="#f3e9d8" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="12 14"/>
    <!-- 竹林 -->
    <g stroke-width="4" stroke-linecap="round"><path d="M430 78V26M442 78V18M454 78V30M466 78V22" stroke="#4d9a57"/><path d="M430 44l-10-7M442 36l11-8M454 48l-10-7M466 40l11-8" stroke="#6fbf6b" stroke-width="3"/></g>
    <!-- 五重塔 -->
    <g>
      <path d="M94 128h72v28H94z" fill="#a23a34"/><path d="M121 134h18v22h-18z" fill="#5b2a20"/>
      <path d="M100 134h12v12h-12zM148 134h12v12h-12z" fill="#fcd98a"/>
      <path d="M72 130q20-6 26-24h64q6 18 26 24z" fill="#2b8a8f" stroke="#1b5d63" stroke-width="2"/>
      <path d="M104 84h52v22h-52z" fill="#b8443c"/><path d="M112 90h10v10h-10zM138 90h10v10h-10z" fill="#fcd98a"/>
      <path d="M84 88q18-6 24-22h44q6 16 24 22z" fill="#35a0a4" stroke="#1b5d63" stroke-width="2"/>
      <path d="M114 50h32v16h-32z" fill="#b8443c"/>
      <path d="M96 54q18-8 34-28 16 20 34 28z" fill="#2b8a8f" stroke="#1b5d63" stroke-width="2"/>
      <path d="M130 28V12" stroke="#d9a441" stroke-width="4" stroke-linecap="round"/><circle cx="130" cy="12" r="4" fill="#f2c45a"/>
      <path d="M88 156h84v7H88z" fill="#8b9a98"/>
    </g>
    <!-- 鳥居與銅鑼 -->
    <g>
      <path d="M532 62h9v78h-9zM583 62h9v78h-9z" fill="#c2413a"/><path d="M529 134h15v8h-15zM580 134h15v8h-15z" fill="#3f3a42"/>
      <path d="M526 72h72v7h-72z" fill="#a8352f"/><path d="M512 48q50 10 100 0l3 12q-53 9-106 0z" fill="#c2413a"/><path d="M509 44q53 10 106 0l2 6q-55 10-110 0z" fill="#3f3a42"/>
      <path d="M562 79v10" stroke="#d9a441" stroke-width="2"/><circle cx="562" cy="101" r="13" fill="#d9a441" stroke="#8a5c1c" stroke-width="2"/><circle cx="562" cy="101" r="5" fill="#f2c45a"/>
    </g>
    <!-- 錦鯉池 -->
    <ellipse cx="322" cy="121" rx="60" ry="15" fill="#8b9a98"/><ellipse cx="322" cy="120" rx="54" ry="11.5" fill="#2aa3b5"/>
    <path d="M298 120q8-5 15 0l5-3v6l-5-3q-7 5-15 0z" fill="#f97316"/><path d="M350 116q-7-4-13 0l-5-3v6l5-3q6 4 13 0z" fill="#fde2df"/>
    <ellipse cx="328" cy="126" rx="7" ry="2.6" fill="#4d9a57"/><ellipse cx="286" cy="116" rx="6" ry="2.4" fill="#4d9a57"/>
    <!-- 紅橋與小溪 -->
    <path d="M372 200q6-22 34-30h44q-22 12-20 30z" fill="#2aa3b5"/>
    <path d="M356 186q54-34 108 0v9q-54-32-108 0z" fill="#c2413a"/><path d="M356 172q54-34 108 0" stroke="#d9564e" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M360 171v17M385 160v17M410 156v17M435 160v17M460 171v17" stroke="#c2413a" stroke-width="5" stroke-linecap="round"/>
    <!-- 櫻花樹 -->
    <path d="M250 76q8-14 2-32M252 58q12-4 18-14" stroke="#6b4226" stroke-width="7" fill="none" stroke-linecap="round"/>
    <g fill="#ec7fb3"><circle cx="232" cy="38" r="17"/><circle cx="276" cy="36" r="17"/><circle cx="254" cy="24" r="20"/></g><g fill="#f9b4d3"><circle cx="246" cy="22" r="11"/><circle cx="272" cy="32" r="9"/><circle cx="228" cy="36" r="8"/></g>
    <path d="M536 190q6-12 0-24" stroke="#6b4226" stroke-width="6" fill="none" stroke-linecap="round"/>
    <g fill="#ec7fb3"><circle cx="522" cy="160" r="14"/><circle cx="552" cy="160" r="14"/><circle cx="537" cy="149" r="15"/></g><g fill="#f9b4d3"><circle cx="531" cy="148" r="8"/><circle cx="552" cy="157" r="7"/></g>
    <!-- 紙傘 -->
    <path d="M296 190l12-30" stroke="#6b4226" stroke-width="3" stroke-linecap="round"/><path d="M280 164q24-28 58 2-16-6-28 0-14-8-30-2z" fill="#e4572e" stroke="#9c3417" stroke-width="2"/>
    <g transform="translate(196 150)"><path d="M-3 0h6v20h-6z" fill="#8b9a98"/><path d="M-9 20h18v4h-18z" fill="#6b7a79"/><path d="M-7-10h14v10h-14z" fill="#a9b6b3"/><path d="M-4-8h8v6h-8z" fill="#fde68a"/><path d="M-12-10Q0-14 0-19 0-14 12-10z" fill="#6b7a79"/></g><g transform="translate(396 112)"><path d="M-3 0h6v20h-6z" fill="#8b9a98"/><path d="M-9 20h18v4h-18z" fill="#6b7a79"/><path d="M-7-10h14v10h-14z" fill="#a9b6b3"/><path d="M-4-8h8v6h-8z" fill="#fde68a"/><path d="M-12-10Q0-14 0-19 0-14 12-10z" fill="#6b7a79"/></g><g transform="translate(492 160)"><path d="M-3 0h6v20h-6z" fill="#8b9a98"/><path d="M-9 20h18v4h-18z" fill="#6b7a79"/><path d="M-7-10h14v10h-14z" fill="#a9b6b3"/><path d="M-4-8h8v6h-8z" fill="#fde68a"/><path d="M-12-10Q0-14 0-19 0-14 12-10z" fill="#6b7a79"/></g>
    <use href="#sakura-bloom" x="70" y="160" width="14" height="14" color="#f9a8d4"/><use href="#sakura-bloom" x="180" y="172" width="12" height="12" color="#fbcfe8"/><use href="#sakura-bloom" x="238" y="122" width="12" height="12" color="#f9a8d4"/><use href="#sakura-bloom" x="396" y="64" width="12" height="12" color="#fbcfe8"/><use href="#sakura-bloom" x="340" y="60" width="14" height="14" color="#f9a8d4"/><use href="#sakura-bloom" x="306" y="76" width="10" height="10" color="#fbcfe8"/><use href="#sakura-bloom" x="470" y="166" width="12" height="12" color="#fbcfe8"/><use href="#sakura-bloom" x="586" y="160" width="14" height="14" color="#f9a8d4"/><use href="#sakura-bloom" x="60" y="112" width="12" height="12" color="#fbcfe8"/><use href="#sakura-bloom" x="250" y="180" width="12" height="12" color="#f9a8d4"/>
    <g fill="#f9b4d3" fill-opacity=".85"><ellipse cx="208" cy="22" rx="4" ry="2.4" transform="rotate(30 208 22)"/><ellipse cx="318" cy="24" rx="4" ry="2.4" transform="rotate(-25 318 24)"/><ellipse cx="384" cy="34" rx="4" ry="2.4" transform="rotate(20 384 34)"/><ellipse cx="500" cy="24" rx="4" ry="2.4" transform="rotate(-35 500 24)"/><ellipse cx="26" cy="90" rx="4" ry="2.4" transform="rotate(20 26 90)"/><ellipse cx="616" cy="92" rx="4" ry="2.4" transform="rotate(-20 616 92)"/></g>
  </symbol>
  <!-- 第 4 島：秋日農場（風車、麥田、稻草人、南瓜、蘿蔔推車） -->
  <symbol id="s-isle-autumn" viewBox="0 0 640 200">
    <rect width="640" height="200" fill="#1b6672"/>
    <path d="M0 40q20-6 40 0M592 24q18-6 36 0M8 176q14-5 28 0M604 168q14-5 28 0" stroke="#4fa3ab" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M44 200Q18 130 62 84 150 34 300 46T560 60Q632 100 604 200z" fill="#8f5f1f"/>
    <g fill="#a9752a"><ellipse cx="360" cy="120" rx="118" ry="17"/><ellipse cx="150" cy="180" rx="60" ry="14"/><ellipse cx="540" cy="180" rx="56" ry="14"/></g>
    <g fill="#c2571f" fill-opacity=".75"><ellipse cx="270" cy="182" rx="34" ry="8"/><ellipse cx="450" cy="124" rx="30" ry="6"/><ellipse cx="190" cy="126" rx="22" ry="7"/></g>
    <!-- 泥土路 -->
    <path d="M210 200C190 160 250 146 330 150S500 150 506 118 440 92 372 92 236 108 214 82" stroke="#dcae62" stroke-width="22" fill="none" stroke-linecap="round"/>
    <path d="M210 200C190 160 250 146 330 150S500 150 506 118 440 92 372 92 236 108 214 82" stroke="#fff4dc" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="12 14"/>
    <!-- 金黃大樹 -->
    <path d="M70 128q8-20 2-44M72 100q12-8 16-18" stroke="#6b4226" stroke-width="9" fill="none" stroke-linecap="round"/>
    <g fill="#d99213"><circle cx="46" cy="66" r="21"/><circle cx="94" cy="64" r="21"/><circle cx="70" cy="44" r="25"/><circle cx="70" cy="74" r="18"/></g><g fill="#f2b632"><circle cx="60" cy="40" r="13"/><circle cx="88" cy="58" r="11"/><circle cx="42" cy="62" r="10"/></g>
    <!-- 風車 -->
    <path d="M124 156l9-66h34l9 66z" fill="#b83a2d"/><path d="M129 122h42l2 12h-46z" fill="#8f2a22"/><path d="M143 156v-18q7-8 14 0v18z" fill="#4b2318"/><circle cx="150" cy="108" r="5" fill="#fcd98a"/>
    <path d="M129 92q4-26 21-28 17 2 21 28z" fill="#3b7396" stroke="#275470" stroke-width="2"/>
    <g transform="rotate(20 150 78)" fill="#f3ead9" stroke="#b9a88c" stroke-width="1.5"><path d="M147 74V32h12v36z"/><path d="M153 75h42v12h-36z"/><path d="M153 82v42h-12V88z"/><path d="M147 81h-42V69h36z"/></g><circle cx="150" cy="78" r="5" fill="#8a5c1c"/>
    <!-- 麥田與柵欄 -->
    <g stroke="#c98f1c" stroke-width="3" stroke-linecap="round"><path d="M252 70V38M268 70V30M284 70V36M300 70V28M316 70V36M332 70V28M348 70V36M364 70V30M380 70V38M396 70V32M412 70V40"/></g>
    <g fill="#f0c04a"><ellipse cx="252" cy="36" rx="5" ry="12"/><ellipse cx="268" cy="28" rx="5" ry="12"/><ellipse cx="284" cy="34" rx="5" ry="12"/><ellipse cx="300" cy="26" rx="5" ry="12"/><ellipse cx="316" cy="34" rx="5" ry="12"/><ellipse cx="332" cy="26" rx="5" ry="12"/><ellipse cx="348" cy="34" rx="5" ry="12"/><ellipse cx="364" cy="28" rx="5" ry="12"/><ellipse cx="380" cy="36" rx="5" ry="12"/><ellipse cx="396" cy="30" rx="5" ry="12"/><ellipse cx="412" cy="38" rx="5" ry="12"/></g>
    <path d="M242 54h182M242 66h182" stroke="#e9dcc6" stroke-width="5" stroke-linecap="round"/><path d="M250 74V46M292 74V46M334 74V46M376 74V46M418 74V46" stroke="#cdbb9d" stroke-width="7" stroke-linecap="round"/>
    <!-- 向日葵 -->
    <path d="M448 80V48M468 80V56" stroke="#5f8a35" stroke-width="4" stroke-linecap="round"/><path d="M448 68l-10-6M468 72l10-6" stroke="#7aa845" stroke-width="5" stroke-linecap="round"/>
    <g fill="none" stroke="#fbc02d" stroke-width="7" stroke-dasharray="5 2.2"><circle cx="448" cy="42" r="9"/><circle cx="468" cy="54" r="8"/></g><circle cx="448" cy="42" r="6.5" fill="#6b3a16"/><circle cx="468" cy="54" r="5.5" fill="#6b3a16"/>
    <!-- 稻草人與玉米 -->
    <path d="M552 150V76M522 94h60" stroke="#7a4b24" stroke-width="5" stroke-linecap="round"/>
    <path d="M538 84h28l3 40h-34z" fill="#3a72b0"/><path d="M526 86h52v13h-52z" fill="#d8622a"/><path d="M545 84h4v18h-4zM556 84h4v18h-4z" fill="#28527f"/>
    <path d="M526 86l-12 4 5 3-6 5 13 1zM578 86l12 4-5 3 6 5-13 1zM538 124l2 10 5-6 5 9 5-9 6 7 6-11z" fill="#f0c04a"/>
    <circle cx="552" cy="68" r="14" fill="#efcf8e"/><path d="M546 64l4 4M550 64l-4 4M555 64l4 4M559 64l-4 4M545 74q7 5 14 0" stroke="#5b3218" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M530 58q22-9 44 0l-1 4q-21-8-42 0z" fill="#6b3f8f"/><path d="M539 56q3-24 14-25 10 2 12 25-13-4-26 0z" fill="#7f50a6"/>
    <path d="M598 158V104" stroke="#5f8a35" stroke-width="4" stroke-linecap="round"/><path d="M598 146q-15-3-17-20M598 134q14-4 15-20" stroke="#7aa845" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="598" cy="112" rx="6" ry="13" fill="#f6cf4b"/>
    <!-- 南瓜 -->
    <ellipse cx="300" cy="120" rx="25" ry="17" fill="#e07a16"/><ellipse cx="300" cy="120" rx="15" ry="17" fill="#f29a2e"/><ellipse cx="300" cy="120" rx="6" ry="17" fill="#f8b552"/><path d="M299 104q-1-8 6-11" stroke="#4f7a30" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M302 102q12-9 20 0-10 7-20 0z" fill="#6fa03f"/>
    <!-- 蘿蔔田 -->
    <ellipse cx="392" cy="126" rx="32" ry="7" fill="#5b3218"/><g fill="#c0265b"><circle cx="374" cy="121" r="7"/><circle cx="392" cy="123" r="7"/><circle cx="410" cy="121" r="7"/></g><path d="M374 115q-7-7-5-12M374 115q5-7 3-13M392 117q-7-7-5-12M392 117q5-7 3-13M410 115q-7-7-5-12M410 115q5-7 3-13" stroke="#6fa03f" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <!-- 推車 -->
    <path d="M346 180h62l-7 14h-48z" fill="#9a5a2a" stroke="#6b3a1a" stroke-width="2"/><path d="M406 182l24-8" stroke="#6b3a1a" stroke-width="5" stroke-linecap="round"/><circle cx="374" cy="172" r="16" fill="#d02c67"/><circle cx="369" cy="166" r="5" fill="#ee6f9c"/><path d="M388 168q22-18 46-4-22 14-46 4z" fill="#6fa03f"/><circle cx="360" cy="192" r="9" fill="#c58a4a" stroke="#6b3a1a" stroke-width="3"/>
    <!-- 紅葉樹與落葉 -->
    <path d="M500 190q5-12 0-22" stroke="#6b4226" stroke-width="6" fill="none" stroke-linecap="round"/><g fill="#c43f1c"><circle cx="486" cy="164" r="13"/><circle cx="514" cy="164" r="13"/><circle cx="500" cy="154" r="15"/></g><g fill="#e86a34"><circle cx="495" cy="151" r="8"/><circle cx="514" cy="161" r="6"/></g>
    <g fill="#ef7f2f"><ellipse cx="232" cy="124" rx="5" ry="2.6" transform="rotate(25 232 124)"/><ellipse cx="258" cy="186" rx="5" ry="2.6" transform="rotate(-20 258 186)"/><ellipse cx="446" cy="172" rx="5" ry="2.6" transform="rotate(30 446 172)"/><ellipse cx="108" cy="176" rx="5" ry="2.6" transform="rotate(-25 108 176)"/><ellipse cx="560" cy="184" rx="5" ry="2.6" transform="rotate(15 560 184)"/></g>
  </symbol>
  <!-- 第 5 島：冰雪村莊（鐘塔、雪屋、結冰湖、滑雪企鵝） -->
  <symbol id="s-isle-snow" viewBox="0 0 640 200">
    <rect width="640" height="200" fill="#14567a"/>
    <path d="M0 40q20-6 40 0M592 24q18-6 36 0M8 176q14-5 28 0M604 168q14-5 28 0" stroke="#4d9cc4" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M44 200Q18 130 62 84 150 34 300 46T560 60Q632 100 604 200z" fill="#c3dcea"/>
    <path d="M70 200Q46 134 84 98 170 52 300 60T548 74Q606 106 582 200z" fill="#dcebf4"/>
    <!-- 結冰湖 -->
    <path d="M256 200q-6-26 40-30t104 4q50 4 44 26z" fill="#7cc0e2"/><path d="M286 184l18 6 10-8M362 180l14 10 20-6M322 194l12-6" stroke="#d6f0fb" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <!-- 石板路 -->
    <path d="M210 200C190 160 250 146 330 150S500 150 506 118 440 92 372 92 236 108 214 82" stroke="#a08d7c" stroke-width="22" fill="none" stroke-linecap="round"/>
    <path d="M210 200C190 160 250 146 330 150S500 150 506 118 440 92 372 92 236 108 214 82" stroke="#fffaf0" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="12 14"/>
    <!-- 雪松 -->
    <g><path d="M57 126h7v12h-7zM199 60h6v10h-6z" fill="#6b4a33"/><path d="M60 58l24 38H36zM60 84l28 44H32z" fill="#2f7a6c"/><path d="M60 58l13 21q-13-6-26 0zM60 84l15 24q-15-6-30 0z" fill="#f7fbfe"/><path d="M202 18l16 26h-32zM202 34l19 30h-38z" fill="#2f7a6c"/><path d="M202 18l9 15q-9-4-18 0zM202 34l10 16q-10-4-20 0z" fill="#f7fbfe"/></g>
    <!-- 鐘塔 -->
    <path d="M136 116h52v44h-52z" fill="#a9683a"/><path d="M130 118l12-24h44l12 24z" fill="#f7fbfe" stroke="#b4cfdf" stroke-width="2"/><path d="M148 130h11v16h-11zM168 130h11v16h-11z" fill="#fcd36a"/>
    <path d="M100 64h38v96h-38z" fill="#bd7a45"/><path d="M100 64h7v96h-7z" fill="#99582e"/><path d="M92 68l27-44 27 44z" fill="#f7fbfe" stroke="#b4cfdf" stroke-width="2"/><path d="M119 24V8" stroke="#8a5c1c" stroke-width="3" stroke-linecap="round"/><path d="M120 8l14 5-14 5z" fill="#d8423a"/>
    <circle cx="121" cy="86" r="12" fill="#fdf3d8" stroke="#e0a52f" stroke-width="3"/><path d="M121 79v7l5 3" stroke="#4b2f1c" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M113 160v-22q8-9 16 0v22z" fill="#5b3218"/><path d="M88 158h108v7H88z" fill="#f7fbfe"/>
    <!-- 路燈 -->
    <path d="M238 78V44" stroke="#3b4657" stroke-width="4" stroke-linecap="round"/><path d="M231 28h14l-2 16h-10z" fill="#fde68a" stroke="#3b4657" stroke-width="2"/><path d="M228 29q10-9 20 0z" fill="#f7fbfe"/>
    <!-- 小木屋 -->
    <path d="M312 40h72v36h-72z" fill="#8a5230"/><path d="M312 52h72M312 64h72" stroke="#6d3e22" stroke-width="2"/><path d="M322 50h14v14h-14zM342 50h14v14h-14z" fill="#fcd36a"/><path d="M364 76V54h12v22z" fill="#4b2a18"/><path d="M362 22h11v-12h-11z" fill="#9a4a38"/><path d="M360 12q6-7 15 0z" fill="#f7fbfe"/><path d="M300 44l20-26h56l20 26q-10 6-20 1-11 6-22 0-12 6-22 0-16 6-32-1z" fill="#f7fbfe" stroke="#b4cfdf" stroke-width="2"/>
    <!-- 冰晶 -->
    <path d="M444 80l6-32 10 32zM456 80l12-42 8 42zM472 80l12-26 2 26z" fill="#58b7e6"/><path d="M450 48l1 32h9zM468 38l-1 42h9z" fill="#a9e0f8"/>
    <!-- 噴泉 -->
    <ellipse cx="300" cy="128" rx="34" ry="9" fill="#8fa9bb"/><ellipse cx="300" cy="125" rx="29" ry="6.5" fill="#62b6e0"/><path d="M296 106h8v18h-8z" fill="#8fa9bb"/><ellipse cx="300" cy="107" rx="15" ry="4.5" fill="#f7fbfe"/><path d="M294 104q6-14 12 0z" fill="#a9e0f8"/>
    <!-- 積雪木頭 -->
    <path d="M382 126l50-10" stroke="#8a5230" stroke-width="13" stroke-linecap="round"/><path d="M382 119l48-9" stroke="#f7fbfe" stroke-width="6" stroke-linecap="round"/><circle cx="381" cy="127" r="6" fill="#d9a56b"/><circle cx="381" cy="127" r="2.6" fill="#a9683a"/>
    <!-- 滑雪企鵝 -->
    <path d="M522 128l72 16q8 1 8-5" stroke="#d8423a" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M533 92l-12 38M584 92l14 40" stroke="#4b5b70" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="558" cy="102" rx="24" ry="30" fill="#2b3445"/><ellipse cx="556" cy="108" rx="15" ry="22" fill="#f7fbfe"/><path d="M536 92q-10 2-6 10l10 2zM580 92q11 2 7 10l-10 2z" fill="#2b3445"/><path d="M544 130h11v6h-13zM562 132h11v6h-13z" fill="#f59e2b"/>
    <circle cx="558" cy="72" r="19" fill="#2b3445"/><ellipse cx="550" cy="75" rx="8" ry="9" fill="#f7fbfe"/><ellipse cx="565" cy="75" rx="8" ry="9" fill="#f7fbfe"/><circle cx="552" cy="74" r="2.8" fill="#1b2230"/><circle cx="563" cy="74" r="2.8" fill="#1b2230"/><path d="M551 80h13l-7 8z" fill="#f59e2b"/>
    <path d="M539 65q2-23 19-23t19 23z" fill="#d8423a"/><path d="M536 61h44v8h-44z" fill="#f7fbfe"/><circle cx="558" cy="40" r="6" fill="#f7fbfe"/>
    <!-- 前景小樹與漿果 -->
    <path d="M500 188h6v8h-6z" fill="#6b4a33"/><path d="M503 150l22 40h-44z" fill="#2f7a6c"/><path d="M503 150l12 22q-12-6-24 0z" fill="#f7fbfe"/><g fill="#d8423a"><circle cx="78" cy="176" r="4"/><circle cx="90" cy="170" r="4"/><circle cx="98" cy="180" r="4"/></g><path d="M70 188q18-10 40 0" stroke="#2f7a6c" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g fill="#fff"><circle cx="30" cy="70" r="2.6"/><circle cx="270" cy="22" r="2.6"/><circle cx="420" cy="26" r="2.6"/><circle cx="508" cy="40" r="2.6"/><circle cx="614" cy="60" r="2.6"/><circle cx="160" cy="30" r="2.6"/></g>
  </symbol>
  <!-- 第 6 島：蘑菇森林（貓頭鷹、枯樹、池塘怪魚、青苔石像） -->
  <symbol id="s-isle-forest" viewBox="0 0 640 200">
    <rect width="640" height="200" fill="#12505a"/>
    <path d="M0 40q20-6 40 0M592 24q18-6 36 0M8 176q14-5 28 0M604 168q14-5 28 0" stroke="#3f8f97" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M44 200Q18 130 62 84 150 34 300 46T560 60Q632 100 604 200z" fill="#4c6b28"/>
    <g fill="#5f8232"><ellipse cx="360" cy="121" rx="122" ry="18"/><ellipse cx="140" cy="182" rx="56" ry="13"/><ellipse cx="540" cy="184" rx="56" ry="13"/><ellipse cx="300" cy="64" rx="60" ry="10"/></g>
    <!-- 泥土路 -->
    <path d="M210 200C190 160 250 146 330 150S500 150 506 118 440 92 372 92 236 108 214 82" stroke="#6a443b" stroke-width="22" fill="none" stroke-linecap="round"/>
    <path d="M210 200C190 160 250 146 330 150S500 150 506 118 440 92 372 92 236 108 214 82" stroke="#d8bfa3" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="12 14"/>
    <!-- 枯樹與貓頭鷹 -->
    <path d="M84 158q10-40 2-72M86 104q-20-10-26-36M86 90q4-26-4-46M88 96q26-10 36-46M108 76q16-2 26-16M64 82q-12 0-20-10" stroke="#6b4b3a" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M66 160q12-18 18-20t24 20z" fill="#6b4b3a"/>
    <g fill="#f0a52e"><path d="M48 98q12-10 26 0zM92 128q14-10 28 0zM112 60q10-9 22 0z"/></g><path d="M62 134q12-10 24 0z" fill="#d8569a"/>
    <path d="M118 142h76" stroke="#7a4b30" stroke-width="9" stroke-linecap="round"/><path d="M188 140q-2-12 4-16 8 6 2 16z" fill="#e0452f"/>
    <ellipse cx="156" cy="110" rx="26" ry="31" fill="#c8602a"/><path d="M132 88l0-22 16 10h16l16-10v22z" fill="#c8602a"/><ellipse cx="156" cy="117" rx="16" ry="21" fill="#f3dfbf"/><path d="M149 112l3 4 4-4 4 4 3-4M149 122l3 4 4-4 4 4 3-4" stroke="#b98a5a" stroke-width="2" fill="none"/>
    <path d="M131 104q-8 20 4 32 6-16 4-32zM181 104q8 20-4 32-6-16-4-32z" fill="#9c4319"/><circle cx="146" cy="89" r="10" fill="#f3dfbf"/><circle cx="166" cy="89" r="10" fill="#f3dfbf"/><path d="M140 90q6 5 12 0M160 90q6 5 12 0" stroke="#4b2a18" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M152 93h8l-4 8z" fill="#4b3a34"/><path d="M146 140v5M152 141v5M161 141v5M167 140v5" stroke="#4b3a34" stroke-width="3.5" stroke-linecap="round"/>
    <!-- 小船 -->
    <path d="M238 58h76l-12 18h-52z" fill="#7a5a2c"/><path d="M234 56h84v6h-84z" fill="#9a7a3c"/><path d="M262 40l28 34" stroke="#b8924e" stroke-width="4" stroke-linecap="round"/><path d="M240 58q12-12 24 0M296 58q8-9 18 0" fill="#7fb03f"/>
    <!-- 青苔石像 -->
    <path d="M388 78q-6-42 36-44 44 0 38 44z" fill="#8d9a86"/><path d="M388 58q2-24 36-26 36 0 38 26-10 8-18 0-9 9-20 0-10 9-18 0-9 7-18 0z" fill="#79a93c"/><path d="M400 44l-5-34 13 1 6 34zM438 44l8-36 13 4-6 36z" fill="#8d9a86"/><path d="M404 60l14 5M446 60l-14 5" stroke="#4d5a49" stroke-width="4" stroke-linecap="round"/><path d="M410 73q15-6 30 0" stroke="#4d5a49" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M420 64h10l3 6h-16z" fill="#a9b6a1"/>
    <path d="M466 78V64" stroke="#e9d6bd" stroke-width="5" stroke-linecap="round"/><path d="M455 66q11-14 22 0z" fill="#a45cc4"/>
    <!-- 池塘與怪魚 -->
    <ellipse cx="318" cy="122" rx="66" ry="13" fill="#8b9a7a"/><ellipse cx="318" cy="121" rx="61" ry="10.5" fill="#2a98a0"/><g fill="#8fc04a"><ellipse cx="272" cy="121" rx="8" ry="3"/><ellipse cx="288" cy="126" rx="7" ry="2.6"/><ellipse cx="366" cy="122" rx="7" ry="2.6"/></g><circle cx="272" cy="118" r="3" fill="#fbc6dc"/>
    <path d="M300 123q0-20 22-21 14 0 24 9l10-5-2 17z" fill="#1f7a62"/><path d="M314 104l8-9 8 8z" fill="#2f9c7c"/><path d="M302 116q12 9 26 2l-3 7h-22z" fill="#c8323c"/><path d="M304 117l3 5 4-3 3 5 4-4 3 4 4-6z" fill="#fff"/><circle cx="312" cy="109" r="4.6" fill="#fff"/><circle cx="311" cy="109" r="2.2" fill="#1b2230"/>
    <!-- 木板 -->
    <path d="M396 118l44-7M400 128l40-6" stroke="#8a5a2c" stroke-width="8" stroke-linecap="round"/>
    <!-- 大蘑菇 -->
    <path d="M568 152q5-30-2-62h22q-5 30 4 62z" fill="#e2c7a4"/><path d="M544 96q4-56 34-58 32 4 36 58-34 12-70 0z" fill="#a8432a"/><path d="M556 82q4-28 18-34" stroke="#d0714c" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M530 154q4-16 0-30h16q-3 14 3 30z" fill="#e2c7a4"/><path d="M508 128q6-28 30-28t30 28q-30 9-60 0z" fill="#b8522f"/><g fill="#f0c9a0"><circle cx="528" cy="116" r="4"/><circle cx="544" cy="110" r="4"/></g>
    <path d="M596 162v-14M610 160v-10" stroke="#e9d6bd" stroke-width="5" stroke-linecap="round"/><path d="M584 150q12-18 24 0z" fill="#d8447c"/><path d="M601 151q9-13 18 0z" fill="#a45cc4"/>
    <!-- 倒木 -->
    <path d="M338 186l90-14" stroke="#7a4b30" stroke-width="20" stroke-linecap="round"/><path d="M350 176l72-11" stroke="#86ab3e" stroke-width="6" stroke-linecap="round"/><circle cx="337" cy="186" r="9" fill="#c89a66"/><circle cx="337" cy="186" r="4" fill="#8a5a3a"/><path d="M362 190q12-12 24 0zM398 184q11-11 22 0z" fill="#e0719c"/>
    <!-- 香蒲與葉子 -->
    <path d="M58 194v-34M68 196v-42M78 196v-32M482 194v-28M492 196v-36" stroke="#6fa03f" stroke-width="3.5" stroke-linecap="round"/><path d="M68 164v-12M58 168v-10M492 170v-12M482 174v-10" stroke="#8a4a26" stroke-width="7" stroke-linecap="round"/>
    <path d="M272 190q-6-14-18-14 4 12 18 14 0-16 8-20 6 10-8 20 12-10 22-6-6 8-22 6z" fill="#3f8a44"/><g fill="#f4e27a"><circle cx="236" cy="124" r="2.6"/><circle cx="452" cy="126" r="2.6"/><circle cx="462" cy="120" r="2.6"/><circle cx="536" cy="184" r="2.6"/><circle cx="556" cy="178" r="2.6"/><circle cx="126" cy="184" r="2.6"/></g>
  </symbol>
  <!-- 第 7 島：熔岩火山（火山、紅龍、寶藏、礦車） -->
  <symbol id="s-isle-lava" viewBox="0 0 640 200">
    <rect width="640" height="200" fill="#12505a"/>
    <path d="M0 40q20-6 40 0M592 24q18-6 36 0M8 176q14-5 28 0M604 168q14-5 28 0" stroke="#3f8f97" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M44 200Q18 130 62 84 150 34 300 46T560 60Q632 100 604 200z" fill="#4a2320"/>
    <!-- 熔岩 -->
    <path d="M150 200q-20-40 30-62t170-36 170-22 60 44-50 76z" fill="#e2571c"/>
    <g fill="none" stroke="#fbb034" stroke-width="4" stroke-linecap="round"><path d="M250 126q16-8 30 0t28 0M420 122q14-7 28 0t24-2M296 182q16-8 30 0t28 0M424 184q14-7 28 0t26-2M534 112q12-6 24 0M526 150q14-7 28 0M166 176q8-8 18-4"/></g>
    <path d="M330 128q8-16 38-16t44 14q-40 10-82 2zM244 196q8-16 30-14t24 18h-54zM372 198q12-20 34-16t18 18z" fill="#5f2f29"/>
    <!-- 火山岩路 -->
    <path d="M210 200C190 160 250 146 330 150S500 150 506 118 440 92 372 92 236 108 214 82" stroke="#8d6f73" stroke-width="22" fill="none" stroke-linecap="round"/>
    <path d="M210 200C190 160 250 146 330 150S500 150 506 118 440 92 372 92 236 108 214 82" stroke="#f0dcd6" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="12 14"/>
    <!-- 火山 -->
    <g fill="#7d8790" fill-opacity=".55"><circle cx="122" cy="26" r="7"/><circle cx="134" cy="18" r="9"/><circle cx="152" cy="12" r="7"/></g>
    <path d="M42 160Q84 118 96 40h48q12 78 58 120z" fill="#6e322a"/><path d="M42 160Q84 118 96 40h14q-6 78-26 120z" fill="#582620"/><ellipse cx="120" cy="40" rx="24" ry="6" fill="#fbb034"/>
    <path d="M102 41q18 6 36 0 2 24 8 38t2 36q-7 6-9-6t-7-26q-5 10-4 32 2 26-5 28-8-2-5-30 0-22-6-30-2 16-8 24-6-4-3-20 3-24 1-46z" fill="#f0641e"/><path d="M116 46q0 34 4 52M132 48q2 20 6 30" stroke="#fbb034" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M40 162q10-20 24-14t18 14zM168 162q8-18 20-12t14 12z" fill="#8a453a"/>
    <!-- 紅龍 -->
    <g transform="translate(38 14) scale(.88)">
    <path d="M330 78q-30 8-54-6-14-10-28-4 10 14 30 20 28 8 54 0z" fill="#b8392c"/><path d="M250 74l-14-10 4 16z" fill="#7c2018"/>
    <path d="M318 48q-14-34-46-36 6 8 4 16 10-2 14 6 10-2 12 8 8-2 16 6z" fill="#6b2a3c"/><path d="M318 48Q300 26 272 12M316 46q-12-8-26-12" stroke="#96405a" stroke-width="2.5" fill="none"/>
    <path d="M296 84q-6-36 30-42 24-2 32-18l20 10q-4 18-14 26t-8 24z" fill="#cc4433"/><path d="M340 84q2-22 18-32l10 6q-10 10-8 26z" fill="#f0b98a"/><path d="M343 74h15M346 65h15" stroke="#d8955f" stroke-width="2"/>
    <path d="M300 86q-2-18 12-20t18 20zM342 86l2-14h12l2 14z" fill="#b8392c"/><path d="M298 82h34v6h-34zM340 82h22v6h-22z" fill="#a02f24"/>
    <path d="M354 26q2-16 20-16 12 0 16 8 16 2 18 12-2 10-20 10-26 2-34-14z" fill="#cc4433"/><path d="M372 34q18 2 36-4-2 10-20 10-10 0-16-6z" fill="#f0b98a"/><path d="M384 34l3 5 3-5 3 5 3-6z" fill="#fff"/><path d="M360 14Q352 6 354-2q10 4 14 13zM374 10q-2-8 4-14 6 6 4 15z" fill="#4b3a4a"/><circle cx="378" cy="19" r="5" fill="#fff"/><circle cx="380" cy="19" r="2.4" fill="#1b2230"/><circle cx="402" cy="27" r="1.8" fill="#7c2018"/>
    <path d="M350 32l-8-4 3 10-9-1 5 9-10 1 6 7M326 42l-6-7-2 10-8-4v10" fill="#7c2018"/>
    </g>
    <!-- 寶藏 -->
    <path d="M500 88q10-30 46-32t52 32q-48 12-98 0z" fill="#e8a820"/><path d="M516 80q14-16 32-16" stroke="#fbdc6a" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="2 9"/><path d="M536 40h46v28h-46z" fill="#8a4f24"/><path d="M536 40q2-20 23-20t23 20z" fill="#a5642e"/><path d="M534 38h50v6h-50zM555 22h8v44h-8z" fill="#f2c24a"/><circle cx="559" cy="48" r="4" fill="#7a4b10"/>
    <path d="M522 82l5-7 5 7-5 6z" fill="#d946b0"/><path d="M574 82l5-7 5 7-5 6z" fill="#38bdf8"/><path d="M548 86l5-7 5 7-5 6z" fill="#34d399"/><path d="M598 52l-14 34M590 60l14 6" stroke="#dfe6ee" stroke-width="4" stroke-linecap="round"/>
    <!-- 礦車 -->
    <path d="M334 131h70" stroke="#a9b0b8" stroke-width="3" stroke-linecap="round"/><path d="M350 108h38l-5 18h-28z" fill="#8f99a3" stroke="#566069" stroke-width="2"/><path d="M352 108q6-10 12-5 6-8 12 0 8-4 10 5z" fill="#33292e"/><circle cx="360" cy="128" r="4.5" fill="#33292e"/><circle cx="378" cy="128" r="4.5" fill="#33292e"/>
    <!-- 岩石與寶石 -->
    <path d="M556 196l8-40 22-8 14 48zM66 196l10-24 22 4 8 20zM470 196q6-18 20-14t14 14z" fill="#6e322a"/><path d="M564 156l22-8-6 22z" fill="#8a453a"/>
    <path d="M536 176l5-8 5 8-5 7z" fill="#d946b0"/><path d="M116 182l5-8 5 8-5 7z" fill="#38bdf8"/><path d="M270 178l5-8 5 8-5 7z" fill="#d946b0"/><path d="M398 178l5-8 5 8-5 7z" fill="#fbbf24"/><path d="M488 178l4-7 4 7-4 6z" fill="#38bdf8"/>
  </symbol>`;

/** 把 sprite 注入到 <body> 最前面（只執行一次） */
export function injectSprite() {
  if (document.getElementById('icon-sprite')) return;
  const holder = document.createElement('div');
  holder.innerHTML = `<svg id="icon-sprite" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="position:absolute;inline-size:0;block-size:0;overflow:hidden">${chestBase}${items}${monsters}${gates}${heroMap}${scenes}${isleScenes}${lands}</svg>`;
  document.body.prepend(holder.firstElementChild);
}

/** 產生 <svg><use></svg> */
export const icon = (id, cls = 'ico') =>
  `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="#${id}"/></svg>`;
