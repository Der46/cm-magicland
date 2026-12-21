// 背景地景（原創 SVG，非遊戲素材）：放在各區塊底部的橫幅，見 index.html 的 .land。
// 每張 2400×160（首頁 2400×240），以中央為準裁切：手機只看到中間約 830 單位，重要物件放在 x 800–1600。
// 物件一律以底部中央為原點（0,0）往上畫；最前層的地面用 var(--next)（下一個區塊的底色），讓區塊之間連續。

const at = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
const flip = (inner) => `<g transform="scale(-1 1)">${inner}</g>`;
const many = (fn, list) => list.map((a) => fn(...a)).join('');

/** 起伏的地面：base 是平均高度，amp 是起伏，step 是一個波的寬度 */
function hill(h, base, amp, step, fill, shift = 0) {
  let d = `M${-shift} ${h}V${base}`;
  for (let x = -shift, up = 1; x < 2400; x += step, up = -up) d += `q${step / 2} ${-up * amp * 2} ${step} 0`;
  return `<path d="${d}V${h}z" fill="${fill}"/>`;
}

/* ---------- 雪村 ---------- */

const pine = (x, y, s, snow = true, c1 = '#1f6b54', c2 = '#2b8567') => at(x, y, s, `
  <path d="M-4 0v-12h8V0z" fill="#6b4226"/>
  <path d="M-26-8h52L0-44z" fill="${c1}"/><path d="M-21-28h42L0-60z" fill="${c2}"/><path d="M-15-46h30L0-74z" fill="${c1}"/>
  ${snow ? '<path d="M0-74l9 17q-5 4-9 0-4 4-9 0zM-21-28l9-14q4 5 7 1 5 6 10 0 3 4 7-1l9 14q-6 3-10-1-5 4-11 0-6 4-11 0-5 3-10 1z" fill="#e8f1ff"/>' : ''}`);

const xmasTree = (x, y, s) => at(x, y, s, `
  <path d="M-5 0v-12H5V0z" fill="#6b4226"/>
  <path d="M-34-8h68L0-54z" fill="#1c7a4e"/><path d="M-27-36h54L0-78z" fill="#249160"/><path d="M-19-62h38L0-98z" fill="#1c7a4e"/>
  <path d="M-24-17q26 12 46-4M-18-43q20 9 34-4M-12-67q13 7 22-3" stroke="#ffd66b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <g fill="#e5484d"><circle cx="-16" cy="-24" r="3.4"/><circle cx="12" cy="-13" r="3.4"/><circle cx="9" cy="-52" r="3"/><circle cx="-6" cy="-75" r="2.6"/></g>
  <g fill="#6fc7ff"><circle cx="15" cy="-30" r="3.2"/><circle cx="-10" cy="-50" r="3"/><circle cx="-3" cy="-34" r="3"/></g>
  <path d="M0-112l4 8 9 1-6.5 6 1.5 9-8-4-8 4 1.5-9-6.5-6 9-1z" fill="#ffd66b" stroke="#b7791f" stroke-width="1.2"/>
  <path d="M-32 0v-13h16V0zM14 0v-10h14V0z" fill="#e5484d"/><path d="M-26 0v-13h4V0zM19 0v-10h4V0z" fill="#ffd66b"/>`);

const cottage = (x, y, s, wall = '#a8643a') => at(x, y, s, `
  <path d="M20-50v-24h12v32z" fill="#7a4a2c"/><path d="M17-78h18v7H17z" fill="#e8f1ff"/>
  <path d="M-36 0v-36L0-64l36 28V0z" fill="${wall}"/><path d="M-36-12h72M-36-24h72" stroke="#7a4428" stroke-width="1.5" stroke-opacity=".6"/>
  <path d="M-48-30L0-72l48 42q-4 9-11 4L0-56l-37 30q-7 5-11-4z" fill="#e8f1ff"/>
  <path d="M-8 0v-22a8 8 0 0 1 16 0V0z" fill="#5a3018"/><circle cx="4" cy="-11" r="1.6" fill="#ffd66b"/>
  <path d="M-29-10v-14h14v14zM15-10v-14h14v14z" fill="#ffd66b" stroke="#5a3018" stroke-width="2"/><path d="M-22-10v-14M-29-17h14M22-10v-14M15-17h14" stroke="#5a3018" stroke-width="1.5"/>`);

const church = (x, y, s) => at(x, y, s, `
  <path d="M-8 0v-42L22-62l30 20V0z" fill="#b87446"/><path d="M-16-38L22-70l38 32q-4 8-10 3L22-58l-28 23q-6 4-10-3z" fill="#e8f1ff"/>
  <path d="M-34 0v-76H-6V0z" fill="#a8643a"/><path d="M-39-74l19-38 19 38z" fill="#e8f1ff"/>
  <path d="M-20-112v-14M-25-121h10" stroke="#ffd66b" stroke-width="3" stroke-linecap="round"/>
  <path d="M-26-44v-12a6 6 0 0 1 12 0v12zM14-14v-16a7 7 0 0 1 14 0v16z" fill="#ffd66b" stroke="#5a3018" stroke-width="2"/>
  <path d="M-28 0v-18a8 8 0 0 1 16 0V0z" fill="#5a3018"/>`);

/** 傳送門：石框＋藍色漩渦 */
const portal = (x, y, s) => at(x, y, s, `
  <ellipse cx="0" cy="-34" rx="29" ry="34" fill="#5b6485"/><ellipse cx="0" cy="-34" rx="29" ry="34" fill="none" stroke="#3a4163" stroke-width="2"/>
  <ellipse cx="0" cy="-34" rx="21" ry="26" fill="#1d6fd6"/><ellipse cx="0" cy="-34" rx="14" ry="19" fill="#3fb4ff"/>
  <path d="M-3-48q15 2 11 17-6 11-15 3-3-9 6-10" stroke="#e3f6ff" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M-34 2q2-16 16-14h36q14-2 16 14z" fill="#6d779b" stroke="#3a4163" stroke-width="2"/>
  <path d="M-24-52l6-5M24-52l-6-5M-29-32h8M29-32h-8" stroke="#8d97ba" stroke-width="3" stroke-linecap="round"/>`);

const penguin = (x, y, s) => at(x, y, s, `
  <ellipse cx="0" cy="-15" rx="12" ry="15" fill="#26304f"/><ellipse cx="0" cy="-12" rx="8" ry="11" fill="#f4f7ff"/>
  <circle cx="-4" cy="-22" r="1.6" fill="#10152b"/><circle cx="4" cy="-22" r="1.6" fill="#10152b"/><path d="M-3-19h6l-3 4z" fill="#f59e0b"/>
  <path d="M-8-1h6M2-1h6" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
  <path d="M-10-27Q-4-42 12-36q2 4-1 9z" fill="#e5484d"/><path d="M-11-26h22" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="13" cy="-34" r="3" fill="#fff"/>`);

const lamp = (x, y, s) => at(x, y, s, `
  <path d="M0 0v-46" stroke="#3a4163" stroke-width="4"/><path d="M-7 0H7" stroke="#3a4163" stroke-width="5" stroke-linecap="round"/>
  <path d="M-7-46H7l3-15h-20z" fill="#ffd66b" stroke="#3a4163" stroke-width="2"/><path d="M-12-61L0-70l12 9z" fill="#e8f1ff"/>`);

const mountain = (x, y, w, h, body, cap) => `<path d="M${x - w} ${y}L${x} ${y - h}l${w} ${h}z" fill="${body}"/>
  <path d="M${x} ${y - h}l${w * 0.32} ${h * 0.32}-${w * 0.14} -${h * 0.05}-${w * 0.14} ${h * 0.1}-${w * 0.16} -${h * 0.1}-${w * 0.2} ${h * 0.05}z" fill="${cap}"/>`;

const village = `
  <symbol id="l-village" viewBox="0 0 2400 240">
    <circle cx="1530" cy="44" r="22" fill="#ffe9b0"/><circle cx="1520" cy="38" r="20" fill="var(--sky)"/>
    ${many(mountain, [
      [160, 200, 230, 130, '#34357a', '#9fb4ea'], [560, 200, 260, 150, '#2f2f70', '#9fb4ea'], [980, 200, 240, 118, '#34357a', '#9fb4ea'],
      [1400, 200, 270, 140, '#2f2f70', '#9fb4ea'], [1850, 200, 260, 150, '#34357a', '#9fb4ea'], [2260, 200, 240, 125, '#2f2f70', '#9fb4ea'],
    ])}
    ${many(pine, [[60, 190, 0.8], [330, 186, 0.7], [420, 190, 0.9], [735, 190, 0.8], [890, 182, 0.7], [1310, 182, 0.75], [1570, 188, 0.8], [1700, 188, 0.7], [2010, 188, 0.85], [2110, 188, 0.7], [2330, 188, 0.9]])}
    ${hill(240, 188, 9, 300, '#8fa8e0', 80)}
    ${church(1420, 198, 0.82)}${cottage(985, 200, 1)}${cottage(620, 204, 0.95, '#935432')}${cottage(1790, 204, 0.95)}${cottage(230, 206, 0.9)}${cottage(2190, 206, 0.95, '#935432')}
    ${hill(240, 204, 7, 260, '#c9d8f8', 190)}
    ${xmasTree(1105, 214, 1.05)}${xmasTree(2050, 216, 0.8)}${xmasTree(470, 216, 0.8)}
    ${lamp(1215, 214, 0.95)}${lamp(870, 214, 0.9)}${lamp(1690, 216, 0.9)}${lamp(735, 216, 0.85)}
    ${portal(1295, 220, 0.85)}${portal(1905, 220, 0.85)}${portal(360, 220, 0.8)}
    ${penguin(1520, 218, 1)}${penguin(1553, 221, 0.78)}${penguin(805, 220, 0.9)}
    ${pine(1615, 218, 0.95)}${pine(100, 220, 1.1)}${pine(2320, 220, 1.1)}
    ${hill(240, 224, 5, 280, 'var(--next)', 60)}
  </symbol>`;

/* ---------- 冰原 ---------- */

const ice = (x, y, s) => at(x, y, s, `
  <path d="M-30 0l-8-34 14-22 10 20 4-44 14-22 12 26-2 32 12-18 12 18-8 44z" fill="#4aa3e8"/>
  <path d="M-24-56l10 20 2 36h-10zM4-102l12 26-4 76H2z" fill="#a9defc"/><path d="M26-62l12 18-8 44h-6z" fill="#7cc6f5"/>`);

const fountain = (x, y, s) => at(x, y, s, `
  <ellipse cx="0" cy="-5" rx="34" ry="8" fill="#6d779b"/><ellipse cx="0" cy="-9" rx="29" ry="6" fill="#7fd0ff"/>
  <path d="M-4-9v-22h8v22z" fill="#8d97ba"/><ellipse cx="0" cy="-31" rx="15" ry="4" fill="#6d779b"/><ellipse cx="0" cy="-33" rx="12" ry="3" fill="#a9defc"/>
  <path d="M0-34q-1-14-10-8M0-34q1-14 10-8M-13-31q-7 6-8 20M13-31q7 6 8 20" stroke="#d6f1ff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`);

const chestBox = (x, y, s) => at(x, y, s, '<use href="#chest-base" x="-24" y="-42" width="48" height="48" style="--c1:#a8511f;--c2:#ffd66b"/>');

const iceland = `
  <symbol id="l-ice" viewBox="0 0 2400 160">
    ${many(mountain, [[240, 130, 200, 84, '#24407f', '#8fb8ea'], [660, 130, 220, 100, '#203a78', '#8fb8ea'], [1080, 130, 200, 86, '#24407f', '#8fb8ea'], [1480, 130, 220, 98, '#203a78', '#8fb8ea'], [1940, 130, 220, 90, '#24407f', '#8fb8ea'], [2300, 130, 180, 96, '#203a78', '#8fb8ea']])}
    ${hill(160, 122, 6, 280, '#4f8fd0', 120)}
    ${ice(930, 134, 0.8)}${ice(1010, 134, 0.5)}${ice(1545, 134, 0.75)}${ice(420, 134, 0.8)}${ice(1980, 134, 0.85)}${ice(120, 134, 0.6)}${ice(2230, 134, 0.6)}
    ${hill(160, 132, 5, 240, '#9cc9f2', 40)}
    ${pine(1090, 138, 0.7)}${pine(1455, 138, 0.75)}${pine(560, 138, 0.8)}${pine(730, 138, 0.65)}${pine(1760, 138, 0.8)}${pine(2110, 138, 0.7)}${pine(300, 138, 0.7)}
    ${portal(1200, 142, 0.8)}${chestBox(1305, 144, 0.9)}${fountain(1385, 144, 0.85)}${penguin(1142, 143, 0.75)}${penguin(845, 143, 0.8)}
    ${chestBox(640, 144, 0.8)}${portal(1860, 142, 0.75)}
    ${hill(160, 146, 5, 260, 'var(--next)', 150)}
  </symbol>`;

/* ---------- 沼澤森林 ---------- */

const oak = (x, y, s) => at(x, y, s, `
  <path d="M-8 0q4-26-2-44M8 0Q4-22 6-44M-2-30q-14-8-22-22M4-34q12-6 20-20" stroke="#5b3a22" stroke-width="8" fill="none" stroke-linecap="round"/>
  <g fill="#2f7a45"><circle cx="-26" cy="-58" r="20"/><circle cx="26" cy="-58" r="20"/><circle cx="0" cy="-72" r="25"/></g>
  <g fill="#4c9f55"><circle cx="-10" cy="-78" r="12"/><circle cx="-32" cy="-64" r="9"/><circle cx="22" cy="-66" r="10"/></g>`);

const shroom = (x, y, s) => at(x, y, s, `
  <path d="M-5 0q3-12 0-20H5Q2-12 5 0z" fill="#f3e3c2"/><path d="M-20-16q2-22 20-22t20 22q-20 6-40 0z" fill="#d8433f"/>
  <g fill="#fbeedb"><circle cx="-9" cy="-24" r="3.5"/><circle cx="4" cy="-31" r="3"/><circle cx="11" cy="-22" r="3"/></g>`);

/** 長苔的石頭臉 */
const stoneHead = (x, y, s) => at(x, y, s, `
  <path d="M-32 0q-8-34 2-58Q0-84 30-58 40-34 32 0z" fill="#75837a"/>
  <path d="M-32-52Q-20-88 6-80q26 2 26 30-9-12-17-6-8-10-17-2-11-8-17 4-8-4-13 2z" fill="#4c9f55"/>
  <path d="M-21-39q8-6 15 0M7-39q8-6 15 0" stroke="#46534b" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M-19-31h10M10-31h10" stroke="#2e3a33" stroke-width="4" stroke-linecap="round"/>
  <path d="M0-34l-6 17h12" stroke="#46534b" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M-13-8q13 5 26 0" stroke="#2e3a33" stroke-width="4" fill="none" stroke-linecap="round"/>`);

const croc = (x, y, s) => at(x, y, s, `
  <path d="M-34 0q-4-24 16-26 5-10 13-3 8 0 10 5 22 2 30 12-14 6-34 5l-6 7z" fill="#3f9c78"/>
  <path d="M-4-7q20 3 38-5 2 9-10 12z" fill="#2f7a5e"/><path d="M4-7l3 5 3-5 3 5 3-6 3 5 3-6" fill="#fff"/>
  <circle cx="-9" cy="-24" r="5" fill="#ffe066"/><path d="M-9-28v8" stroke="#1b2b23" stroke-width="2.4"/>`);

const owl = (x, y, s) => at(x, y, s, `
  <ellipse cx="0" cy="-16" rx="13" ry="16" fill="#a8643a"/><ellipse cx="0" cy="-10" rx="8" ry="9" fill="#e7bd86"/><path d="M-12-26l-1-9 8 4zM12-26l1-9-8 4z" fill="#a8643a"/>
  <circle cx="-5" cy="-22" r="5" fill="#fff3cf"/><circle cx="5" cy="-22" r="5" fill="#fff3cf"/><circle cx="-5" cy="-22" r="2.3" fill="#2b1606"/><circle cx="5" cy="-22" r="2.3" fill="#2b1606"/><path d="M-2-18h4l-2 4z" fill="#f59e0b"/>`);

const bridge = (x, y, s) => at(x, y, s, `
  <path d="M-56 0Q0-34 56 0v7Q0-24-56 7z" fill="#8a5230"/><path d="M-56-15Q0-49 56-15" stroke="#a8643a" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M-50 0v-18M-25-9v-20M0-14v-20M25-9v-20M50 0v-18" stroke="#6b3f1f" stroke-width="5" stroke-linecap="round"/>`);

const lily = (x, y, s) => at(x, y, s, '<ellipse cx="0" cy="0" rx="13" ry="4" fill="#5fb85e"/><path d="M0 0l9-4 4 3z" fill="#1f7a86"/>');

const swamp = `
  <symbol id="l-swamp" viewBox="0 0 2400 160">
    ${hill(160, 86, 16, 220, '#1e3a4a', 60)}
    ${many((x, s) => pine(x, 104, s, false, '#1c4a48', '#235a52'), [[70, 0.9], [210, 0.7], [480, 0.9], [590, 0.7], [820, 0.9], [955, 0.7], [1260, 0.85], [1480, 0.75], [1590, 0.95], [1800, 0.8], [2050, 0.9], [2160, 0.7], [2340, 0.9]])}
    ${hill(160, 108, 7, 260, '#2f6f48', 30)}
    ${oak(1040, 124, 0.95)}${oak(1440, 124, 0.9)}${oak(330, 124, 0.95)}${oak(700, 122, 0.85)}${oak(1920, 124, 0.95)}${oak(2250, 122, 0.85)}
    ${stoneHead(1160, 126, 0.92)}${stoneHead(560, 128, 0.8)}${stoneHead(1720, 126, 0.85)}
    ${owl(1500, 122, 0.9)}${owl(410, 124, 0.85)}${owl(2010, 124, 0.9)}
    <path d="M1185 160q30-32 150-32t150 32zM60 160q30-24 130-24t120 24zM780 160q20-22 100-22t100 22zM1990 160q30-26 130-26t130 26z" fill="#1f7a86"/>
    <path d="M1270 138q26-4 52 0M1370 141q18-3 36 0M850 144q14-3 28 0M2090 142q20-3 40 0" stroke="#6fd0d6" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${bridge(1335, 140, 0.95)}${bridge(2120, 142, 0.9)}${croc(1240, 146, 0.72)}${croc(880, 150, 0.7)}${lily(1410, 146, 1)}${lily(1440, 150, 0.8)}${lily(925, 148, 0.8)}${lily(180, 146, 1)}
    ${shroom(1090, 136, 0.75)}${shroom(1112, 140, 0.5)}${shroom(1555, 138, 0.8)}${shroom(790, 136, 0.7)}${shroom(640, 138, 0.8)}${shroom(1840, 138, 0.8)}${shroom(20, 138, 0.8)}
    ${hill(160, 150, 4, 240, 'var(--next)', 90)}
  </symbol>`;

/* ---------- 遺跡（隱藏任務：水晶、花瓶、蜘蛛、熔岩花、兔子雕像） ---------- */

const crystals = (x, y, s) => at(x, y, s, `
  <path d="M-22 0l-8-22 10-14 10 12 2 24zM22 0l10-18-8-14-12 10-4 22z" fill="#c22f4e"/><path d="M-10 0l-4-38L0-60l14 22L10 0z" fill="#e5486b"/>
  <path d="M0-60l14 22L10 0H1z" fill="#f58aa3"/><path d="M-20-36l10 12 1 24h-6z" fill="#e5486b"/>`);

const vase = (x, y, s) => at(x, y, s, `
  <path d="M-8 0q-14-12-12-26 2-10 13-14v-8H7v8q11 4 13 14 2 14-12 26z" fill="#d8843a"/><path d="M-11-50h22" stroke="#a85c20" stroke-width="5" stroke-linecap="round"/>
  <path d="M-20-24q20 8 40 0M-18-15q18 7 36 0" stroke="#ffd66b" stroke-width="3" fill="none"/><path d="M-15-36q-12 0-7 11M15-36q12 0 7 11" stroke="#a85c20" stroke-width="3.5" fill="none"/>`);

const bunnyStatue = (x, y, s) => at(x, y, s, `
  <path d="M-24 0v-10h48V0z" fill="#5b6485"/><path d="M-19-10v-6h38v6z" fill="#6d779b"/>
  <path d="M-15-16q-3-24 15-24t15 24z" fill="#2fa37c"/><circle cx="0" cy="-46" r="13" fill="#36b489"/>
  <path d="M-9-54q-8-24-1-28 7 3 6 26zM9-54q8-24 1-28-7 3-6 26z" fill="#36b489"/><path d="M-7-58q-3-13-1-18M7-58q3-13 1-18" stroke="#1f7a5c" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M-7-47h4M3-47h4" stroke="#124534" stroke-width="3" stroke-linecap="round"/><path d="M-3-41q3 3 6 0" stroke="#124534" stroke-width="2" fill="none"/><circle cx="0" cy="-27" r="5" fill="#ffd66b"/>`);

const lavaFlower = (x, y, s) => at(x, y, s, `
  <path d="M0 0q-3-14 0-26M0-8q-10 0-14-9M0-12q10 0 14-9" stroke="#3f8f52" stroke-width="4" fill="none" stroke-linecap="round"/>
  <g fill="#e5484d"><circle cx="-11" cy="-34" r="9"/><circle cx="11" cy="-34" r="9"/><circle cx="-7" cy="-45" r="9"/><circle cx="7" cy="-45" r="9"/><circle cx="0" cy="-28" r="9"/></g><circle cx="0" cy="-37" r="7" fill="#ffb02e"/>`);

const spider = (x, y, s) => at(x, y, s, `
  <path d="M-8-10q-14-12-20 0v10M-9-14q-14-16-24-4M8-10q14-12 20 0v10M9-14q14-16 24-4" stroke="#6b3aa0" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <circle cx="0" cy="-13" r="13" fill="#9a4fd0"/><path d="M-7-22q7-5 14 0" stroke="#c98cf0" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="-4" cy="-11" r="3.5" fill="#fff"/><circle cx="4" cy="-11" r="3.5" fill="#fff"/><circle cx="-4" cy="-10" r="1.6" fill="#1b1030"/><circle cx="4" cy="-10" r="1.6" fill="#1b1030"/>`);

const pillar = (x, y, s, h = 70) => at(x, y, s, `
  <path d="M-15 0v-8h30v8zM-15-${h}v-9h30v9z" fill="#6f66a8"/><path d="M-11-8v-${h - 8}h22v${h - 8}z" fill="#5a5192"/><path d="M-4-10v-${h - 12}M4-10v-${h - 12}" stroke="#474078" stroke-width="2.5"/>`);

const brokenPillar = (x, y, s) => at(x, y, s, `
  <path d="M-15 0v-8h30v8z" fill="#6f66a8"/><path d="M-11-8v-26l7-6 5 5 6-8 4 6v29z" fill="#5a5192"/><path d="M-4-10v-24M4-10v-24" stroke="#474078" stroke-width="2.5"/>`);

const ruins = `
  <symbol id="l-ruins" viewBox="0 0 2400 160">
    ${hill(160, 100, 14, 260, '#332a6e', 50)}
    ${many((x, s, h) => pillar(x, 122, s, h), [[940, 0.9], [1010, 0.9, 86], [1395, 0.9, 86], [1465, 0.9], [150, 0.9], [220, 0.9, 86], [620, 0.85], [1830, 0.9, 86], [1900, 0.9], [2280, 0.9]])}
    <path d="M922 52l53-20 53 20zM1377 42l54-18 54 18zM135 42l50-18 52 18zM1812 42l54-18 54 18z" fill="#6f66a8"/>
    ${brokenPillar(860, 124, 0.9)}${brokenPillar(1545, 124, 0.95)}${brokenPillar(400, 124, 0.9)}${brokenPillar(2060, 124, 0.95)}${brokenPillar(700, 124, 0.8)}
    ${hill(160, 124, 6, 240, '#4a3d8f', 100)}
    ${bunnyStatue(1200, 138, 0.98)}${bunnyStatue(500, 140, 0.8)}${bunnyStatue(2170, 140, 0.8)}
    ${crystals(1100, 140, 0.8)}${crystals(1135, 143, 0.45)}${crystals(300, 140, 0.8)}${crystals(1720, 140, 0.85)}
    ${vase(1290, 141, 0.8)}${vase(1325, 143, 0.6)}${vase(800, 141, 0.75)}${vase(1970, 141, 0.8)}${vase(60, 141, 0.75)}
    ${lavaFlower(1050, 142, 0.72)}${lavaFlower(1505, 142, 0.75)}${lavaFlower(1625, 142, 0.7)}${lavaFlower(590, 142, 0.75)}${lavaFlower(2350, 142, 0.75)}
    ${spider(1435, 143, 0.8)}${spider(905, 143, 0.75)}${spider(1790, 143, 0.75)}${spider(210, 143, 0.75)}
    ${hill(160, 147, 5, 260, 'var(--next)', 30)}
  </symbol>`;

/* ---------- 熔岩與野性轉盤 ---------- */

const flame = (x, y, s) => at(x, y, s, `
  <path d="M0 0q-20-4-16-24 3-9 9-15 0 8 5 10-2-18 10-30-1 14 6 21 7 9 5 19-3 17-19 19z" fill="#ea580c"/><path d="M0 0q-11-3-9-14 2-6 6-9 0 5 4 6 0-8 5-14 1 8 4 12 3 6 2 9-2 9-12 10z" fill="#ffb02e"/>`);

const volcano = (x, y, w, h) => `<path d="M${x - w} ${y}L${x - 18} ${y - h}h36L${x + w} ${y}z" fill="#4a1f3d"/>
  <path d="M${x - 18} ${y - h}h36l10 14q-7 14-13 4-5 20-13 4-6 12-12-6-8 6-18-2z" fill="#f2711c"/>`;

/** 轉盤：12 格外圈＋8 格內圈，上方是金色面具與指針 */
function wheel(cx, cy, r) {
  const seg = (n, ro, ri, colors) => Array.from({ length: n }, (_, i) => {
    const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n;
    const p = (rad, ang) => `${(cx + rad * Math.sin(ang)).toFixed(1)} ${(cy - rad * Math.cos(ang)).toFixed(1)}`;
    return `<path d="M${p(ro, a)}A${ro} ${ro} 0 0 1 ${p(ro, b)}L${p(ri, b)}A${ri} ${ri} 0 0 0 ${p(ri, a)}z" fill="${colors[i % colors.length]}"/>`;
  }).join('');
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#6e1f38"/><circle cx="${cx}" cy="${cy}" r="${r - 5}" fill="#ffd66b"/>
    ${seg(12, r - 9, r * 0.52, ['#f0b429', '#d9921a'])}${seg(8, r * 0.5, r * 0.2, ['#e7b8f2', '#7a4fc4'])}
    <circle cx="${cx}" cy="${cy}" r="${r * 0.2}" fill="#74441f"/>
    <path d="M${cx - 13} ${cy - r - 1}h26l-13 21z" fill="#ffd66b" stroke="#8a5a00" stroke-width="2" stroke-linejoin="round"/>
    <path d="M${cx - 22} ${cy - r + 2}q-6-22 8-24l3-11 6 7 5-12 5 12 6-7 3 11q14 2 8 24-22 8-44 0z" fill="#f0b429" stroke="#8a5a00" stroke-width="2" stroke-linejoin="round"/>
    <path d="M${cx - 13} ${cy - r - 9}h9M${cx + 4} ${cy - r - 9}h9M${cx - 8} ${cy - r}h16" stroke="#6b3f00" stroke-width="3" stroke-linecap="round"/><path d="M${cx} ${cy - r - 25}l4 5-4 6-4-6z" fill="#e5484d"/>`;
}

const rock = (x, y, s) => at(x, y, s, '<path d="M-26 0l-4-14 12-16 16-6 18 10 12 18-3 8z" fill="#5a2a45"/><path d="M-18-30l16-6 4 14-14 8z" fill="#75395a"/>');

const lava = `
  <symbol id="l-lava" viewBox="0 0 2400 160">
    ${volcano(280, 130, 170, 92)}${volcano(870, 130, 170, 84)}${volcano(1560, 130, 180, 90)}${volcano(2140, 130, 180, 96)}
    ${hill(160, 118, 8, 220, '#5e2340', 70)}
    ${wheel(1200, 128, 86)}
    ${many(flame, [[1085, 136, 0.9], [1056, 140, 0.6], [1315, 136, 0.9], [1346, 140, 0.6], [640, 138, 0.8], [1800, 138, 0.8], [100, 138, 0.7], [2330, 138, 0.8]])}
    <path d="M0 160v-20q60-10 120 0t120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0v20z" fill="#f2711c"/>
    <path d="M880 146q16-4 32 0M990 149q12-3 24 0M1390 147q16-4 32 0M1500 150q12-3 24 0M520 146q16-4 32 0M1890 147q16-4 32 0" stroke="#ffd66b" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${rock(960, 150, 0.9)}${rock(1450, 150, 0.95)}${rock(820, 152, 0.7)}${rock(1590, 152, 0.7)}${rock(420, 150, 1)}${rock(1980, 150, 1)}${rock(200, 152, 0.8)}
    ${lavaFlower(935, 146, 0.6)}${lavaFlower(1485, 146, 0.6)}
    ${hill(160, 153, 4, 240, 'var(--next)', 140)}
  </symbol>`;

/* ---------- 榮耀殿堂（台座上放本站自己的怪物造型） ---------- */

const pedestal = (x, y, h, monster) => `
  <path d="M${x - 34} ${y}v-${h}h68v${h}z" fill="#a9793f"/><path d="M${x - 40} ${y - h}v-10h80v10z" fill="#e0b35c"/><path d="M${x - 34} ${y - h}h68v5h-68z" fill="#7d5528"/>
  <path d="M${x - 18} ${y}v-${h - 10}M${x} ${y}v-${h - 10}M${x + 18} ${y}v-${h - 10}" stroke="#7d5528" stroke-width="3"/>
  ${monster ? `<use href="#m-${monster}" x="${x - 32}" y="${y - h - 72}" width="64" height="64"/>` : ''}`;

const banner = (x, s) => at(x, 0, s, '<path d="M-17 0h34v74l-17-13-17 13z" fill="#a62b3c"/><path d="M-17 0h34v7h-34z" fill="#e0b35c"/><path d="M0 22l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1z" fill="#ffd66b"/>');

const torch = (x, y) => `<path d="M${x - 5} ${y}h10l-3 22h-4z" fill="#7d5528"/>${flame(x, y + 2, 0.5)}`;

const column = (x) => `<path d="M${x - 20} 0h40v14h-40zM${x - 20} 140h40v20h-40z" fill="#6b4a5e"/><path d="M${x - 14} 14h28v126h-28z" fill="#573b52"/><path d="M${x - 5} 18v118M${x + 5} 18v118" stroke="#452d45" stroke-width="3"/>`;

const hall = `
  <symbol id="l-hall" viewBox="0 0 2400 160">
    <path d="M0 0h2400v8H0zM0 136h2400v24H0z" fill="#4a2f4a"/>
    ${[40, 300, 560, 810, 1000, 1400, 1590, 1840, 2100, 2360].map(column).join('')}
    ${many(banner, [[170, 0.9], [430, 0.9], [685, 0.9], [905, 0.75], [1495, 0.75], [1715, 0.9], [1970, 0.9], [2230, 0.9]])}
    ${[1060, 1340, 750, 1650, 360, 2040].map((x) => torch(x, 62)).join('')}
    ${pedestal(1200, 150, 58, 'cyclops')}${pedestal(1105, 152, 34, 'chief')}${pedestal(1295, 152, 34, 'maskPriest')}
    ${pedestal(905, 152, 20, 'vineChucky')}${pedestal(1495, 152, 20, 'lavaMonster')}
    ${pedestal(170, 152, 24)}${pedestal(430, 152, 34, 'maskPriest')}${pedestal(685, 152, 24, 'chief')}${pedestal(1715, 152, 24, 'vineChucky')}${pedestal(1970, 152, 34, 'lavaMonster')}${pedestal(2230, 152, 24)}
    <path d="M0 152h2400v8H0z" fill="var(--next)"/>
  </symbol>`;

export const lands = `${village}${iceland}${swamp}${ruins}${lava}${hall}`;
