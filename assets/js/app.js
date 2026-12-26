// 魔法王國資訊站 — 主程式（原生 ES Modules，無需建置）
// 遊戲資料與計算規則一律從目前版本（V）取得，不要在這裡直接 import data.js 的遊戲資料。
import { LANGUAGES } from './data.js';
import { VERSIONS, detectVersion, rememberVersion, islandsWith } from './versions/index.js';
import { t, detectLanguage, setLanguage, getLanguage, rememberLanguage, sharedLanguage } from './i18n.js';
import { injectSprite, icon } from './icons.js';
import { initTeams } from './teams.js';

const $ = (sel, root = document) => root.querySelector(sel);

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/* ---------- 版本（5 島／7 島）與各版本自己的介面狀態 ---------- */

let V = detectVersion();

/** 預設選第一個有資料的區；全部尚未設定時選第一個 */
const firstReady = (field) => Math.max(0, islandsWith(V, field).findIndex((i) => i[field]));

/** 每個版本各記自己選到的區、下注倍數，切換版本不互相影響 */
const uiByVersion = {};
const ui = () => {
  if (!uiByVersion[V.id]) uiByVersion[V.id] = { potions: firstReady('potions'), bet: {}, hidden: firstReady('hidden'), monsters: 'all', card: { hidden: 0, monsters: 0 } };
  return uiByVersion[V.id];
};

/** 用目前版本的規則計算；規則尚未設定時回傳 null（不推測、不沿用其他版本） */
const calc = (rule, ...args) => (V.calc[rule] ? V.calc[rule](...args) : null);

const zoneName = (no) => t('common.zone', { n: no });

/* ---------- 尚未設定的內容 ---------- */

const pendingText = () => `<span class="pending-text">${esc(t('version.pending'))}</span>`;
const pendingCard = (title) => `<div class="card pending">
  <p class="pending__title">${title ? `${esc(title)} · ` : ''}${esc(t('version.pending'))}</p>
  <p class="muted">${esc(t('version.pendingBody'))}</p>
</div>`;

/* ---------- 手機版：次要內容收進折疊，桌機直接攤開 ---------- */

const smallScreen = matchMedia('(max-width: 767px)');
const fold = (label, html) =>
  smallScreen.matches ? `<details class="fold"><summary>${esc(label)}</summary>${html}</details>` : html;

/* ---------- 手機版：左右切換的卡片（隱藏旅程、怪物圖鑑） ---------- */

const calm = matchMedia('(prefers-reduced-motion: reduce)');

/** 桌機是格狀排列；手機一次一張，可左右滑動或按箭頭 */
function deck(id, gridClass, cards, label) {
  if (!smallScreen.matches || cards.length < 2) return `<div class="${gridClass}">${cards.join('')}</div>`;
  const btn = (dir, name, key) =>
    `<button type="button" class="deck__btn" data-deck="${id}" data-dir="${dir}" aria-label="${esc(t(key))}">${icon(`u-${name}`, 'ico')}</button>`;
  return `<div class="deck" id="${id}-deck" role="group" aria-label="${esc(label)}">
    <div class="deck__nav">
      ${btn(-1, 'prev', 'common.prevCard')}
      <p class="deck__count" aria-live="polite"></p>
      ${btn(1, 'next', 'common.nextCard')}
    </div>
    <div class="deck__track">${cards.join('')}</div>
  </div>`;
}

const deckTrack = (id) => $(`#${id}-deck .deck__track`);
const deckStep = (track) => track.children[1].offsetLeft - track.children[0].offsetLeft;

function setCard(id, i) {
  ui().card[id] = i;
  $(`#${id}-deck .deck__count`).textContent = `${i + 1} / ${deckTrack(id).children.length}`;
}

/** 滑動時更新張數。按箭頭的捲動途中不更新，連按才會一張一張往前 */
const deckTimer = {};
function onDeckScroll(id, track) {
  const sync = () => {
    delete deckTimer[id];
    if (!track.isConnected) return;
    const i = Math.min(track.children.length - 1, Math.max(0, Math.round(track.scrollLeft / deckStep(track))));
    if (i !== ui().card[id]) setCard(id, i);
  };
  clearTimeout(deckTimer[id]);
  deckTimer[id] = setTimeout(sync, 100);
}

/** 跳到第 i 張；重新繪製（例如切換語言）後也用它回到原本那張 */
function goToCard(id, i, smooth) {
  const track = deckTrack(id);
  if (!track) return;
  track.style.scrollBehavior = smooth && !calm.matches ? 'smooth' : 'auto';
  track.scrollLeft = i * deckStep(track);
  setCard(id, i);
}

/* ---------- 數字格式 ---------- */

/** 遊戲顯示單位：無條件捨去（1,267,000 → 1.26M、888,500 → 888.5K），與原始表格一致 */
export function fmtGame(n) {
  if (n == null) return '–';
  const trunc = (v, d) => Math.floor(v * 10 ** d) / 10 ** d;
  if (n >= 1_000_000) return `${trunc(n / 1_000_000, 2)}M`;
  if (n >= 1_000) return `${trunc(n / 1_000, 1)}K`;
  return String(n);
}
const fmtFull = (n) => (n == null ? '–' : new Intl.NumberFormat(getLanguage()).format(n));

/** 數字：顯示遊戲單位，滑過顯示完整數字 */
const figure = (n, cls = '') => (n == null ? pendingText() : `<span class="num ${cls}" title="${esc(fmtFull(n))}">${fmtGame(n)}</span>`);

/* ---------- 道具 ---------- */

function itemHtml({ id, qty, amount, note }) {
  let text = t(`items.${id}`);
  if (amount != null) text += ` ${fmtGame(amount)}`;
  if (note) text += ` (${note})`;
  return `<li class="item">
    ${icon(`i-${id}`, 'ico item__icon')}
    <span class="item__name">${esc(text)}</span>
    ${qty ? `<span class="item__qty">×${qty}</span>` : ''}
  </li>`;
}
const itemList = (items) => `<ul class="items" role="list">${items.map(itemHtml).join('')}</ul>`;

/** 紅旗記號（本站的 signature：只用在紅旗路線的步驟） */
const flagMark = (label) => `<span class="flag-mark">${icon('i-flag', 'ico ico--sm')}${esc(label)}</span>`;

/* ---------- 分頁（藥水的區與下注倍數、隱藏旅程的區） ---------- */

const potionIsland = () => islandsWith(V, 'potions')[ui().potions];
const tabs = {
  potions: { get: () => ui().potions, set: (i) => { ui().potions = i; }, render: () => renderPotions() },
  bet: { get: () => ui().bet[potionIsland().no] || 0, set: (i) => { ui().bet[potionIsland().no] = i; }, render: () => renderPotions() },
  hidden: { get: () => ui().hidden, set: (i) => { ui().hidden = i; ui().card.hidden = 0; }, render: () => renderHidden() },
};

/** items: [{ text, pending? }]；超過 5 個時手機改成 4 欄多列 */
function tabList(group, items, label) {
  const idx = tabs[group].get();
  return `<div class="tabs${items.length > 5 ? ' tabs--many' : ''}" role="tablist" aria-label="${esc(label)}">
    ${items
      .map(
        ({ text, pending }, i) => `<button type="button" role="tab" class="tab${pending ? ' is-pending' : ''}" id="${group}-tab-${i}"
          aria-selected="${i === idx}" aria-controls="${group}-panel" tabindex="${i === idx ? 0 : -1}"
          data-group="${group}" data-idx="${i}">${esc(text)}${pending ? `<span class="visually-hidden"> ${esc(t('version.pending'))}</span>` : ''}</button>`,
      )
      .join('')}
  </div>`;
}
const zoneTabs = (group, islands) =>
  tabList(group, islands.map((i) => ({ text: zoneName(i.no), pending: i[group] === null })), t('areas.zone'));

function selectTab(group, idx) {
  tabs[group].set(idx);
  tabs[group].render();
  const btn = $(`#${group}-tab-${idx}`);
  if (btn) btn.focus({ preventScroll: true });
}

/* ---------- 攻略重點 ---------- */

function renderStrategy() {
  const S = V.strategy;
  if (!S) { $('#strategy-body').innerHTML = pendingCard(); return; }

  const s = (k) => esc(t(`${S.ns}.${k}`));
  // 圖示＋短標籤；完整句子收進「看說明」
  const more = (html) => `<details class="more"><summary>${esc(t('strategy.more'))}</summary>${html}</details>`;
  const bullets = (items) => `<ul class="bullets" role="list">${items.map((it) => `<li>${s(it.key)}</li>`).join('')}</ul>`;
  const flow = (items) => `<ol class="flow" role="list">
    ${items.map((it, i) => `<li class="flow__node">
      <span class="flow__icon">${icon(it.icon, 'ico')}</span>
      <span class="flow__label"><span class="flow__no">${i + 1}</span>${s(`${it.key}s`)}</span>
    </li>`).join('')}
  </ol>`;

  $('#strategy-body').innerHTML = `
    <section class="strategy-block" aria-labelledby="route-title">
      <h3 id="route-title" class="block-title">${s('routeTitle')}</h3>
      <ol class="scene-grid" role="list">
        ${S.route
          .map(
            (r, i) => `<li class="card scene-card">
              <svg class="scene" viewBox="0 0 160 100" aria-hidden="true"><use href="#${r.scene}"/></svg>
              <h4><span class="scene-card__no">${i + 1}</span>${s(`${r.key}Title`)}</h4>
              ${more(`<p>${s(`${r.key}Body`)}</p>`)}
            </li>`,
          )
          .join('')}
      </ol>
    </section>

    <section class="strategy-block card" aria-labelledby="potion-route-title">
      <header class="card__head">
        <h3 id="potion-route-title">${s('potionTitle')}</h3>
        <p class="muted">${s('potionNote')}</p>
      </header>
      <div class="lanes">
        <div class="lane">
          <h4 class="lane__title">${icon('i-potion', 'ico')}${icon('i-potion', 'ico')}${s('richTitle')}</h4>
          ${flow(S.rich)}
          ${more(bullets(S.rich))}
        </div>
        <div class="lane">
          <h4 class="lane__title">${icon('i-potion', 'ico')}${s('poorTitle')}</h4>
          ${flow(S.poor)}
          ${more(bullets(S.poor))}
        </div>
      </div>
    </section>

    <div class="strategy-row">
      <article class="card strategy-legend">
        <h3>${s('legendTitle')}</h3>
        <ul class="legend" role="list">
          ${S.legend.map((l) => `<li>${icon(l.icon, 'ico')}<span>${s(l.key)}</span></li>`).join('')}
        </ul>
      </article>
      <article class="card">
        <h3>${s('tipsTitle')}</h3>
        <ul class="legend" role="list">
          ${S.tips.map((it) => `<li>${icon(it.icon, 'ico')}<span>${s(`${it.key}s`)}</span></li>`).join('')}
        </ul>
        ${more(bullets(S.tips))}
      </article>
      <article class="card">
        <h3>${s('monsterTitle')}</h3>
        <svg class="scene" viewBox="0 0 160 100" aria-hidden="true"><use href="#s-tree-gap"/></svg>
        <p>${s('monsterShort')}</p>
        ${more(`<p>${s('monsterBody')}</p>`)}
      </article>
    </div>

    <section class="formula" aria-labelledby="formula-title">
      <h3 id="formula-title" class="block-title">${s('formulaTitle')}</h3>
      <ol class="formula__words" role="list">
        ${S.formula
          .map((it) => `<li>${icon(it.icon, 'ico formula__icon')}<span>${s(it.key)}</span></li>`)
          .join('')}
      </ol>
    </section>`;
}

/* ---------- 藥水需求 ---------- */

const FLAG_LABELS = ['0/3', '1/3', '2/3'];

function renderPotions() {
  const islands = islandsWith(V, 'potions');
  const island = potionIsland();
  const tiers = island.potions;

  $('#potions-body').innerHTML = `
    ${zoneTabs('potions', islands)}
    <div role="tabpanel" id="potions-panel" aria-labelledby="potions-tab-${ui().potions}">
      ${tiers || island.scene ? isleFrame(island, tiers ? potionPanel(tiers) : '') : pendingCard(zoneName(island.no))}
    </div>`;
}

/** 上方放全島總計，有自己風格的島（v7.js 的 scene、theme）再加場景；下面沿用同一套表格。
 *  藥水資料還沒有的島只放場景與待補說明 */
function isleFrame(island, html) {
  const total = island.potions && calc('potionIslandTotal', island.potions);
  if (!island.scene && total == null) return html;
  const info = island.potions
    ? `<p class="potion-total">
        <span>${esc(t('potions.islandTotal', { zone: zoneName(island.no) }))}</span>
        ${total == null ? pendingText() : `<strong>${fmtGame(total)}</strong><span class="muted">${fmtFull(total)}</span>`}
      </p>
      ${island.potionNoteKey ? `<p class="muted isle__note">${esc(t(island.potionNoteKey))}</p>` : ''}`
    : `<p class="pending__title">${esc(zoneName(island.no))} · ${esc(t('version.pending'))}</p>
      <p class="muted isle__note">${esc(t('version.pendingBody'))}</p>`;
  return `<div class="isle${island.theme ? ` isle--${island.theme}` : ''}">
    <div class="isle__banner${island.scene ? '' : ' isle__banner--plain'}">
      ${island.scene ? `<svg class="isle__scene" viewBox="0 0 640 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="#${island.scene}"/></svg>` : ''}
      <div class="isle__info">${info}</div>
    </div>
    ${html}
  </div>`;
}

function potionPanel(tiers) {
  const idx = tabs.bet.get();
  const tier = tiers[idx];
  const total = calc('potionTotal', tier);

  const name = (x) => x.bet || x.label;

  return `${tabList('bet', tiers.map((x) => ({ text: name(x) })), t(tier.bet ? 'potions.bet' : 'monsters.reward'))}
    <div class="card potion-panel" role="tabpanel" id="bet-panel" aria-labelledby="bet-tab-${idx}">
      <p class="potion-total">
        <span>${esc(t('potions.total', { bet: name(tier) }))}</span>
        ${total == null ? pendingText() : `<strong>${fmtGame(total)}</strong><span class="muted">${fmtFull(total)}</span>`}
      </p>
      ${tier.reward ? itemList(tier.reward) : ''}
      <div class="flag-grid">
        ${tier.flags
          .map((col, f) => `<section class="flag-col" data-flag="${f}" aria-label="${FLAG_LABELS[f]}">
              <header class="flag-col__head">
                <h3 class="flag-col__title">${flagMark(FLAG_LABELS[f])}</h3>
                <p class="flag-col__sub"><span>${esc(t('potions.subtotal'))}</span> ${figure(calc('potionSubtotal', col))}</p>
              </header>
              <ol class="cells" role="list">
                ${col
                  .map((v, i) => {
                    const cyc = tier.cyclops && tier.cyclops.flag === f && i >= tier.cyclops.from;
                    return `<li class="cell${cyc ? ' cell--cyclops' : ''}"
                      title="${esc(fmtFull(v))}${cyc ? ` · ${esc(t('monsters.names.cyclops'))}` : ''}">
                      <span class="cell__i">${i + 1}</span><span class="cell__v">${fmtGame(v)}</span>
                    </li>`;
                  })
                  .join('')}
              </ol>
            </section>`)
          .join('')}
      </div>
      ${tier.cyclops ? `<p class="note note--cyclops">${esc(t('potions.cyclopsNote'))}</p>` : ''}
    </div>`;
}

/* ---------- 隱藏旅程 ---------- */

function stepHtml(st, flagBet) {
  // 獎勵列：不耗藥水
  if (st.r) {
    return `<li class="step step--reward">
      <span class="step__label">${esc(t(st.hidden ? 'hidden.hiddenReward' : 'hidden.stepReward'))}</span>
      <span class="step__items">${itemList(st.r)}</span>
    </li>`;
  }
  let label;
  if (st.f) label = flagMark(flagBet ? `${flagBet} ${st.f}` : st.f);
  else if (st.o) label = esc(t(`hidden.obstacles.${st.o}`));
  else if (st.x) label = `${esc(st.p)} <span class="muted">${esc(t(`hidden.extra.${st.x}`))}</span>`;
  else label = esc(st.p);

  const cost = st.overlap
    ? `<span class="muted">${esc(t('hidden.overlap', { name: t(`hidden.quests.${st.overlap}`) }))}</span>`
    : figure(st.c);

  return `<li class="step${st.f ? ' step--flag' : ''}${st.overlap ? ' step--overlap' : ''}">
    <span class="step__label">${label}</span>
    ${st.areaTag ? `<span class="step__area">${esc(t('hidden.area', { n: st.areaTag }))}</span>` : ''}
    <span class="step__cost">${cost}</span>
  </li>`;
}

function questCard(q, flagBet) {
  // 區域標籤只在區域變化時顯示
  let area;
  const steps = q.steps.map((st) => {
    const out = { ...st };
    if (st.a && st.a !== area) { area = st.a; out.areaTag = st.a; }
    return out;
  });
  return `<article class="card quest">
    <header class="quest__head">
      <h3>${esc(t(`hidden.quests.${q.id}`))}</h3>
      <p class="quest__total"><span class="muted">${esc(t('hidden.questTotal'))}</span>${figure(q.total, 'num--lg')}</p>
    </header>
    ${q.noteKey ? `<p class="quest__note muted">${esc(t(q.noteKey))}</p>` : ''}
    <div class="quest__reward"><span class="muted">${esc(t('hidden.questReward'))}</span>${itemList(q.reward)}</div>
    ${fold(t('hidden.stepsFold'), `<ol class="steps" role="list">${steps.map((st) => stepHtml(st, flagBet)).join('')}</ol>`)}
  </article>`;
}

function renderHidden() {
  const islands = islandsWith(V, 'hidden');
  const island = islands[ui().hidden];

  $('#hidden-body').innerHTML = `
    ${zoneTabs('hidden', islands)}
    <div role="tabpanel" id="hidden-panel" aria-labelledby="hidden-tab-${ui().hidden}">
      ${island.hidden ? hiddenPanel(island.hidden) : pendingCard(zoneName(island.no))}
    </div>`;
  goToCard('hidden', ui().card.hidden);
}

function hiddenPanel(data) {
  const quests = data.quests.map((q) => questCard(q, data.flagBet));
  const extras = (data.extras || []).map(
    (e) => `<article class="card quest-extra">
              <h3>${esc(t(`hidden.quests.${e.id}`))}</h3>
              <p class="quest-extra__cost">${e.c ? figure(e.c, 'num--lg') : `<span class="muted">${esc(t('hidden.enemiesNote'))}</span>`}</p>
              <div class="quest__reward"><span class="muted">${esc(t('hidden.questReward'))}</span>${itemList(e.reward)}</div>
            </article>`,
  );
  const label = t('nav.hidden');
  // 手機把另外的任務接在同一疊卡片後面；桌機另成一列
  const body = smallScreen.matches
    ? deck('hidden', 'quest-grid', quests.concat(extras), label)
    : deck('hidden', 'quest-grid', quests, label) + (extras.length ? `<div class="quest-extras">${extras.join('')}</div>` : '');

  return `<div class="hidden-summary">
      <p class="hidden-summary__total">
        <span>${esc(t('hidden.zoneTotal'))}</span>
        ${data.total == null ? pendingText() : `<strong title="${esc(fmtFull(data.total))}">${fmtGame(data.total)}</strong>`}
        ${data.totalNoteKey ? `<span class="muted">${esc(t(data.totalNoteKey))}</span>` : ''}
      </p>
      ${data.noteKey ? `<p class="muted">${esc(t(data.noteKey))}</p>` : ''}
    </div>
    ${body}`;
}

/* ---------- 大門與鑰匙（只放各區域門檻獎勵） ---------- */

function renderGates() {
  const zoneCell = (zone, span) =>
    `<th scope="rowgroup" rowspan="${span}" class="zone-cell" data-zone="${zone}">
      <span class="zone-dot" aria-hidden="true"></span>${esc(zoneName(zone))}</th>`;

  $('#gates-body').innerHTML = `
    <article class="card table-card">
      <h3>${esc(t('areas.thresholdTitle'))}</h3>
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr>
            <th scope="col">${esc(t('areas.zone'))}</th>
            <th scope="col">${esc(t('areas.place'))}</th>
            <th scope="col" class="end">${esc(t('areas.keys'))}</th>
          </tr></thead>
          ${islandsWith(V, 'thresholds').map(({ no, thresholds: rows }) => (rows
            ? `<tbody>${rows
              .map(
                (r, i) => `<tr>
                  ${i === 0 ? zoneCell(no, rows.length) : ''}
                  <td>${esc(t(`areas.places.${r.place}`))}</td>
                  <td class="end">${itemList([r.keys])}</td>
                </tr>`,
              )
              .join('')}</tbody>`
            : `<tbody><tr>${zoneCell(no, 1)}<td colspan="2">${pendingText()}</td></tr></tbody>`)).join('')}
        </table>
      </div>
    </article>`;
}

/* ---------- 怪物 ---------- */

function renderMonsters() {
  const islands = islandsWith(V, 'monsters');
  const zone = ui().monsters;
  const shown = islands.filter((i) => zone === 'all' || i.no === zone);
  const list = shown.flatMap((i) => i.monsters || []);
  // 部分區還沒有資料時，合計要說明哪些區沒算進去
  const missing = shown.filter((i) => !i.monsters).map((i) => zoneName(i.no));
  const options = [{ val: 'all', text: t('common.all') }]
    .concat(islands.map((i) => ({ val: i.no, text: zoneName(i.no), pending: !i.monsters })));

  $('#monsters-body').innerHTML = `
    <div class="toolbar">
      <div class="segmented${options.length > 5 ? ' tabs--many' : ''}" role="group" aria-label="${esc(t('monsters.filter'))}">
        ${options
          .map(
            (o) => `<button type="button" class="segmented__btn${o.pending ? ' is-pending' : ''}" data-zone="${o.val}" aria-pressed="${o.val === zone}">
              ${esc(o.text)}</button>`,
          )
          .join('')}
      </div>
      ${list.length
        ? `<p class="summary">${esc(t('monsters.summary', { count: list.length }))} ${figure(calc('monsterTotal', list), 'num--strong')}
            ${missing.length ? `<span class="muted">${esc(t('version.excluded', { zones: missing.join(/^(zh|ja)/.test(getLanguage()) ? '、' : ', ') }))}</span>` : ''}</p>`
        : ''}
    </div>
    ${list.length
      ? deck('monsters', 'monster-grid', list.map(monsterCard), t('nav.monsters'))
      : pendingCard(zone === 'all' ? '' : zoneName(zone))}`;
  goToCard('monsters', ui().card.monsters);
}

function monsterCard(m) {
  const name = t(`monsters.names.${m.name}`);
  const badges = [
    m.priority && `<span class="tag tag--priority">${esc(t('monsters.priority'))}</span>`,
    m.mustPass && `<span class="tag tag--must">${esc(t('monsters.mustPass'))}</span>`,
  ].filter(Boolean).join('');
  const final = m.finalKey ? `<p>${esc(t(m.finalKey))}</p>` : itemList(m.final);

  const stages = `<div class="table-wrap">
      <table class="stage-table">
        <caption class="visually-hidden">${esc(name)} #${m.no}</caption>
        <thead><tr>
          <th scope="col">${esc(t('monsters.hp'))}</th>
          <th scope="col">${esc(t('monsters.reward'))}</th>
          <th scope="col" class="end">${esc(t('monsters.cost'))}</th>
        </tr></thead>
        <tbody>
          ${m.stages
            .map(
              (s) => `<tr>
                <td class="num">${fmtFull(s.hp)}</td>
                <td>${itemList(s.reward)}</td>
                <td class="end">${figure(s.cost)}</td>
              </tr>`,
            )
            .join('')}
        </tbody>
      </table>
    </div>`;
  const finalHtml = `<div class="monster__final">
      <h4>${esc(t('monsters.final'))}</h4>
      ${final}
    </div>`;

  return `<article class="card monster${m.priority ? ' monster--priority' : ''}" data-zone="${m.zone}">
    <header class="monster__head">
      <div class="monster__avatar">
        ${icon(`m-${m.name}`, 'monster__art')}
        <span class="monster__no">${m.no}</span>
      </div>
      <div class="monster__id">
        <h3 class="monster__name">${esc(name)}</h3>
        <p class="monster__zone"><span class="zone-dot" aria-hidden="true"></span>${esc(zoneName(m.zone))}</p>
        ${badges ? `<p class="monster__badges">${badges}</p>` : ''}
      </div>
      <p class="monster__total"><span class="muted">${esc(t('monsters.total'))}</span>${figure(m.total, 'num--lg')}</p>
    </header>
    ${smallScreen.matches ? finalHtml + fold(t('monsters.stagesFold'), stages) : stages + finalHtml}
  </article>`;
}

/* ---------- 版本切換與首頁 ---------- */

/** 各區資料狀態表：版本還有待補欄位時，取代首頁路線圖 */
function statusTable() {
  const rows = [['potions', 'nav.potions'], ['hidden', 'nav.hidden'], ['thresholds', 'nav.gates'], ['monsters', 'nav.monsters']];
  const cell = (v) => {
    if (v === undefined) return '<td>–</td>';
    return `<td><span class="dot${v ? ' dot--on' : ''}"></span><span class="visually-hidden">${esc(t(v ? 'version.ready' : 'version.pending'))}</span></td>`;
  };
  return `<div class="card status">
    <h2 class="status__title">${esc(t('version.statusTitle'))}</h2>
    <table class="status__table">
      <thead><tr><td></td>${V.islands.map((i) => `<th scope="col"><span aria-hidden="true">${i.no}</span><span class="visually-hidden">${esc(zoneName(i.no))}</span></th>`).join('')}</tr></thead>
      <tbody>${rows.map(([f, key]) => `<tr><th scope="row">${esc(t(key))}</th>${V.islands.map((i) => cell(i[f])).join('')}</tr>`).join('')}</tbody>
    </table>
    <p class="status__key muted" aria-hidden="true">
      <span><span class="dot"></span> ${esc(t('version.pending'))}</span><span><span class="dot dot--on"></span> ${esc(t('version.ready'))}</span>
    </p>
  </div>`;
}

function renderVersion() {
  $('#version-switch').innerHTML = VERSIONS.map(
    (v) => `<button type="button" class="version-btn" data-version="${v.id}" aria-pressed="${v === V}">
      <span class="version-btn__name">${esc(t('version.name', { n: v.islandCount }))}</span>
      <span class="version-btn__date">${esc(t(v.dateKey))}</span></button>`,
  ).join('');
  $('#version-note').textContent = t(V.noteKey);

  const hasPending = V.islands.some((i) => Object.values(i).includes(null));
  $('#hero-aside').innerHTML = hasPending
    ? statusTable()
    : V.heroMap ? `<svg class="hero__map" viewBox="0 0 560 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="#${V.heroMap}"/></svg>` : '';

  // 各區塊的標題與說明文字也跟著版本走
  for (const [id, sec] of Object.entries(V.sections)) {
    if (sec.titleKey) $(`#${id}-title`).textContent = t(sec.titleKey);
    for (const part of ['intro', 'note']) {
      const el = $(`#${id}-${part}`);
      const key = sec[`${part}Key`];
      if (el) { el.hidden = !key; el.textContent = key ? t(key) : ''; }
    }
  }
}

/** 重新繪製後留在原本閱讀的區塊（兩個版本的頁面長度差很多） */
function keepSection(render) {
  const current = [...document.querySelectorAll('main > section')]
    .filter((s) => s.getBoundingClientRect().top < innerHeight / 2).pop();
  render();
  if (current && current.id !== 'top') jumpTo(current);
}
const jumpTo = (el) => el.scrollIntoView({ behavior: 'instant', block: 'start' });

function changeVersion(id) {
  const next = VERSIONS.find((v) => v.id === id);
  if (!next || next === V) return;
  V = next;
  rememberVersion(V);
  keepSection(renderAll);
  $(`[data-version="${id}"]`).focus({ preventScroll: true });
}

/* ---------- 語言選單 ---------- */

function renderLangMenu() {
  $('#lang-menu').innerHTML = LANGUAGES.map(
    (l) => `<li><button type="button" lang="${l.code}" data-lang="${l.code}"
      aria-current="${l.code === getLanguage()}">${esc(l.label)}</button></li>`,
  ).join('');
  $('#lang-current').textContent = LANGUAGES.find((l) => l.code === getLanguage())?.label ?? '';
  $('#lang-short').textContent = getLanguage() === 'zh-TW' ? '中文' : getLanguage().toUpperCase();
}

/* ---------- 主繪製（順序與頁面區塊相同） ---------- */

function renderAll() {
  renderLangMenu();
  renderVersion();
  renderStrategy();
  renderPotions();
  renderHidden();
  renderGates();
  renderMonsters();
  $('#year').textContent = new Date().getFullYear();
}

async function changeLanguage(code) {
  const run = async () => { if (await setLanguage(code)) renderAll(); };
  if (document.startViewTransition && !calm.matches) {
    // 快速連點時前一個 transition 會被中止；吞掉 ready 的 AbortError，只等 DOM 更新完成
    const vt = document.startViewTransition(run);
    vt.ready.catch(() => {});
    await vt.updateCallbackDone.catch(() => {});
  } else {
    await run();
  }
}

/* ---------- 事件（事件委派） ---------- */

document.addEventListener('click', (e) => {
  const langBtn = e.target.closest('[data-lang]');
  if (langBtn) {
    $('#lang-popover').hidePopover?.();
    rememberLanguage(langBtn.dataset.lang);
    changeLanguage(langBtn.dataset.lang);
    return;
  }
  const verBtn = e.target.closest('[data-version]');
  if (verBtn) { changeVersion(verBtn.dataset.version); return; }
  const arrow = e.target.closest('[data-deck]');
  if (arrow) {
    const id = arrow.dataset.deck;
    const n = deckTrack(id).children.length;
    const next = ui().card[id] + Number(arrow.dataset.dir);
    // 頭尾相接；繞回去時直接跳，不捲過整疊
    goToCard(id, (next + n) % n, next >= 0 && next < n);
    return;
  }
  const seg = e.target.closest('.segmented__btn[data-zone]');
  if (seg) {
    ui().monsters = seg.dataset.zone === 'all' ? 'all' : Number(seg.dataset.zone);
    ui().card.monsters = 0;
    renderMonsters();
    $(`.segmented__btn[data-zone="${seg.dataset.zone}"]`).focus({ preventScroll: true });
    return;
  }
  const tab = e.target.closest('.tab[data-group]');
  if (tab) selectTab(tab.dataset.group, Number(tab.dataset.idx));
});

// 滑動卡片時更新張數（scroll、toggle 不會冒泡，用 capture）
document.addEventListener('scroll', (e) => {
  if (e.target.classList?.contains('deck__track')) onDeckScroll(e.target.parentElement.id.replace('-deck', ''), e.target);
}, true);

// 展開一張的步驟，同一疊的其他張也一起展開，左右滑就能直接比較
document.addEventListener('toggle', (e) => {
  const track = e.target.closest?.('.deck__track');
  if (!track) return;
  for (const d of track.querySelectorAll('.fold')) if (d.open !== e.target.open) d.open = e.target.open;
}, true);

// 分頁鍵盤操作（WAI-ARIA Tabs pattern）
document.addEventListener('keydown', (e) => {
  const tab = e.target.closest?.('.tab[data-group]');
  if (!tab) return;
  const group = tab.dataset.group;
  const n = tab.parentElement.querySelectorAll('.tab').length;
  const i = Number(tab.dataset.idx);
  const next = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
  if (next !== undefined) { e.preventDefault(); selectTab(group, next); }
});

/* ---------- 舊版手機瀏覽器相容 ---------- */

// Popover API（Safari 17 / Chrome 114 以前沒有）：改用 hidden 屬性切換語言選單
const langPopover = $('#lang-popover');
if (!('popover' in HTMLElement.prototype)) {
  langPopover.removeAttribute('popover');
  langPopover.hidden = true;
  langPopover.classList.add('lang-popover--fallback');
  const langBtn = $('[popovertarget="lang-popover"]');
  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    langPopover.hidden = !langPopover.hidden;
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#lang-popover')) langPopover.hidden = true;
  });
  langPopover.hidePopover = () => { langPopover.hidden = true; };
}

/* ---------- 螢幕寬度跨過手機斷點時，重新決定折疊或攤開 ---------- */

const onBreakpoint = () => { renderHidden(); renderMonsters(); };
if (smallScreen.addEventListener) smallScreen.addEventListener('change', onBreakpoint);
else smallScreen.addListener(onBreakpoint); // Safari 13 以前

/* ---------- 導覽列標示目前區塊 ---------- */

function markCurrent(id) {
  const nav = $('.site-nav');
  for (const a of nav.querySelectorAll('a')) {
    const on = a.hash === `#${id}`;
    if (on) {
      a.setAttribute('aria-current', 'true');
      nav.scrollLeft = a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2;
    } else a.removeAttribute('aria-current');
  }
}
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) markCurrent(e.target.id); }),
    { rootMargin: '-30% 0px -69% 0px' },
  );
  document.querySelectorAll('main > section').forEach((s) => spy.observe(s));
}

/* ---------- 網址上的區塊 ---------- */

/** #zone4、#zone5 是合併前的舊連結：開到藥水區塊的對應區 */
function openHash() {
  const id = location.hash.slice(1);
  const zone = /^zone(\d)$/.exec(id);
  if (zone) {
    const idx = islandsWith(V, 'potions').findIndex((i) => i.no === Number(zone[1]));
    if (idx >= 0) { ui().potions = idx; renderPotions(); }
  }
  const target = document.getElementById(zone ? 'potions' : id);
  if (target) jumpTo(target);
}
addEventListener('hashchange', () => { if (/^#zone\d$/.test(location.hash)) openHash(); });

/* ---------- 按「上一頁」回來時，套用在其他攻略站改過的語言 ---------- */

addEventListener('pageshow', (e) => {
  const code = e.persisted && sharedLanguage();
  if (code && code !== getLanguage()) changeLanguage(code);
});

/* ---------- 啟動 ---------- */

// 不用 top-level await，讓 iOS 15 以前的 Safari / LINE 內建瀏覽器也能執行
injectSprite();
initTeams();
setLanguage(detectLanguage()).then(() => {
  renderAll();
  // 內容是 JS 產生的，載入後再捲到網址上的區塊
  if (location.hash) openHash();
});
