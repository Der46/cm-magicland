// 魔法王國資訊站 — 主程式（原生 ES Modules，無需建置）
import {
  GATES, MONSTERS, POTIONS, LANGUAGES,
  STRATEGY, HIDDEN_QUESTS, AREA_THRESHOLDS, KEY_POTIONS,
} from './data.js';
import { t, detectLanguage, setLanguage, getLanguage } from './i18n.js';
import { injectSprite, icon } from './icons.js';

const $ = (sel, root = document) => root.querySelector(sel);

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const sum = (arr) => arr.reduce((a, b) => a + b, 0);

/* ---------- 數字格式 ---------- */

/** 遊戲顯示單位：無條件捨去（1,267,000 → 1.26M、888,500 → 888.5K），與原始表格一致 */
export function fmtGame(n) {
  const trunc = (v, d) => Math.floor(v * 10 ** d) / 10 ** d;
  if (n >= 1_000_000) return `${trunc(n / 1_000_000, 2)}M`;
  if (n >= 1_000) return `${trunc(n / 1_000, 1)}K`;
  return String(n);
}
const fmtFull = (n) => new Intl.NumberFormat(getLanguage()).format(n);

/** 數字：顯示遊戲單位，滑過顯示完整數字 */
const figure = (n, cls = '') => `<span class="num ${cls}" title="${esc(fmtFull(n))}">${fmtGame(n)}</span>`;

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

/* ---------- 分頁（第四區／第五區藥水、隱藏旅程共用） ---------- */

const tabs = {
  'potion-zone4': { idx: 0, count: () => POTIONS.zone4.length, render: () => renderPotions('zone4') },
  'potion-zone5': { idx: 0, count: () => POTIONS.zone5.length, render: () => renderPotions('zone5') },
  hidden: { idx: 0, count: () => 2, render: () => renderHidden() },
};

function tabList(group, labels, label) {
  const { idx } = tabs[group];
  return `<div class="tabs" role="tablist" aria-label="${esc(label)}">
    ${labels
      .map(
        (text, i) => `<button type="button" role="tab" class="tab" id="${group}-tab-${i}"
          aria-selected="${i === idx}" aria-controls="${group}-panel" tabindex="${i === idx ? 0 : -1}"
          data-group="${group}" data-idx="${i}">${esc(text)}</button>`,
      )
      .join('')}
  </div>`;
}

function selectTab(group, idx) {
  tabs[group].idx = idx;
  tabs[group].render();
  $(`#${group}-tab-${idx}`)?.focus();
}

/* ---------- 攻略重點 ---------- */

function renderStrategy() {
  const s = (k) => esc(t(`strategy.${k}`));
  // 圖示＋短標籤；完整句子收進「看說明」
  const more = (html) => `<details class="more"><summary>${s('more')}</summary>${html}</details>`;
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
        ${STRATEGY.route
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
          ${flow(STRATEGY.rich)}
          ${more(bullets(STRATEGY.rich))}
        </div>
        <div class="lane">
          <h4 class="lane__title">${icon('i-potion', 'ico')}${s('poorTitle')}</h4>
          ${flow(STRATEGY.poor)}
          ${more(bullets(STRATEGY.poor))}
        </div>
      </div>
    </section>

    <div class="strategy-row">
      <article class="card strategy-legend">
        <h3>${s('legendTitle')}</h3>
        <ul class="legend" role="list">
          ${STRATEGY.legend.map((l) => `<li>${icon(l.icon, 'ico')}<span>${s(l.key)}</span></li>`).join('')}
        </ul>
      </article>
      <article class="card">
        <h3>${s('tipsTitle')}</h3>
        <ul class="legend" role="list">
          ${STRATEGY.tips.map((it) => `<li>${icon(it.icon, 'ico')}<span>${s(`${it.key}s`)}</span></li>`).join('')}
        </ul>
        ${more(bullets(STRATEGY.tips))}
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
        ${STRATEGY.formula
          .map((it) => `<li>${icon(it.icon, 'ico formula__icon')}<span>${s(it.key)}</span></li>`)
          .join('')}
      </ol>
    </section>`;
}

/* ---------- 藥水需求（第四區、第五區） ---------- */

const FLAG_LABELS = ['0/3', '1/3', '2/3'];

function renderPotions(zone) {
  const group = `potion-${zone}`;
  const tiers = POTIONS[zone];
  const tier = tiers[tabs[group].idx];
  const total = sum(tier.flags.flat());

  $(`#${zone}-body`).innerHTML = `
    ${tabList(group, tiers.map((x) => x.bet), t('potions.bet'))}
    <div class="card potion-panel" role="tabpanel" id="${group}-panel" aria-labelledby="${group}-tab-${tabs[group].idx}">
      <div class="flag-grid">
        ${tier.flags
          .map((col, f) => `<section class="flag-col" data-flag="${f}" aria-label="${FLAG_LABELS[f]}">
              <h3 class="flag-col__title">${flagMark(FLAG_LABELS[f])}</h3>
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
              <p class="flag-col__sub"><span>${esc(t('potions.subtotal'))}</span>${figure(sum(col))}</p>
            </section>`)
          .join('')}
      </div>
      ${tier.cyclops ? `<p class="note note--cyclops">${esc(t('potions.cyclopsNote'))}</p>` : ''}
      <p class="potion-total">
        <span>${esc(t('potions.total', { bet: tier.bet }))}</span>
        <strong>${fmtGame(total)}</strong>
        <span class="muted">${fmtFull(total)}</span>
      </p>
    </div>`;
}

/* ---------- 隱藏旅程 ---------- */

function stepHtml(st) {
  // 獎勵列：不耗藥水
  if (st.r) {
    return `<li class="step step--reward">
      <span class="step__label">${esc(t(st.hidden ? 'hidden.hiddenReward' : 'hidden.stepReward'))}</span>
      <span class="step__items">${itemList(st.r)}</span>
    </li>`;
  }
  let label;
  if (st.f) label = flagMark(`300K ${st.f}`);
  else if (st.o) label = esc(t(`hidden.obstacles.${st.o}`));
  else if (st.x) label = `${esc(st.p)} <span class="muted">${esc(t(`hidden.extra.${st.x}`))}</span>`;
  else label = esc(st.p);

  const cost = st.overlap
    ? `<span class="muted">${esc(t('hidden.overlap', { name: t(`hidden.quests.${st.overlap}`) }))}</span>`
    : figure(st.c);

  return `<li class="step${st.f ? ' step--flag' : ''}">
    <span class="step__label">${label}</span>
    ${st.areaTag ? `<span class="step__area">${esc(t('hidden.area', { n: st.areaTag }))}</span>` : ''}
    <span class="step__cost">${cost}</span>
  </li>`;
}

function questCard(q) {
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
    <ol class="steps" role="list">${steps.map(stepHtml).join('')}</ol>
    <footer class="quest__reward"><span class="muted">${esc(t('hidden.questReward'))}</span>${itemList(q.reward)}</footer>
  </article>`;
}

function renderHidden() {
  const zones = ['zone4', 'zone5'];
  const zone = zones[tabs.hidden.idx];
  const data = HIDDEN_QUESTS[zone];

  const extras = data.extras
    ? `<div class="quest-extras">
        ${data.extras
          .map(
            (e) => `<article class="card quest-extra">
              <h3>${esc(t(`hidden.quests.${e.id}`))}</h3>
              <p class="quest-extra__cost">${e.c ? figure(e.c, 'num--lg') : `<span class="muted">${esc(t('hidden.enemiesNote'))}</span>`}</p>
              <div class="quest__reward"><span class="muted">${esc(t('hidden.questReward'))}</span>${itemList(e.reward)}</div>
            </article>`,
          )
          .join('')}
      </div>`
    : '';

  $('#hidden-body').innerHTML = `
    ${tabList('hidden', zones.map((z) => t(`hidden.${z}`)), t('hidden.title'))}
    <div role="tabpanel" id="hidden-panel" aria-labelledby="hidden-tab-${tabs.hidden.idx}">
      <div class="hidden-summary">
        <p class="muted">${esc(t(`hidden.${zone}Note`))}</p>
        <p class="hidden-summary__total">
          <span>${esc(t('hidden.zoneTotal'))}</span>
          <strong title="${esc(fmtFull(data.total))}">${fmtGame(data.total)}</strong>
          ${zone === 'zone5' ? `<span class="muted">${esc(t('hidden.excludesMonsters'))}</span>` : ''}
        </p>
      </div>
      <div class="quest-grid">${data.quests.map(questCard).join('')}</div>
      ${extras}
      <p class="note">${esc(t('hidden.tip'))}</p>
    </div>`;
}

/* ---------- 區域門檻 ---------- */

function renderAreas() {
  const zoneCell = (zone, span) =>
    `<th scope="rowgroup" rowspan="${span}" class="zone-cell" data-zone="${zone}">
      <span class="zone-dot" aria-hidden="true"></span>${esc(t('common.zone', { n: zone }))}</th>`;

  const thresholds = `
    <article class="card table-card">
      <h3>${esc(t('areas.thresholdTitle'))}</h3>
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr>
            <th scope="col">${esc(t('areas.zone'))}</th>
            <th scope="col">${esc(t('areas.place'))}</th>
            <th scope="col" class="end">${esc(t('areas.keys'))}</th>
          </tr></thead>
          ${AREA_THRESHOLDS.map(
            (z) => `<tbody>${z.rows
              .map(
                (r, i) => `<tr>
                  ${i === 0 ? zoneCell(z.zone, z.rows.length) : ''}
                  <td>${esc(t(`areas.places.${r.place}`))}</td>
                  <td class="end">${itemList([r.keys])}</td>
                </tr>`,
              )
              .join('')}</tbody>`,
          ).join('')}
        </table>
      </div>
    </article>`;

  const keyPotions = KEY_POTIONS.map(
    (z) => `<article class="card table-card" data-zone="${z.zone}">
      <h4><span class="zone-dot" aria-hidden="true"></span>${esc(t('common.zone', { n: z.zone }))}</h4>
      <div class="table-scroll">
      <table class="data-table">
        <thead><tr>
          <th scope="col">${esc(t('areas.place'))}</th>
          <th scope="col" class="end">${esc(t('areas.potion'))}</th>
          <th scope="col" class="end">${esc(t('areas.reward'))}</th>
        </tr></thead>
        <tbody>${z.rows
          .map(
            (r) => `<tr>
              <td>${esc(t(`areas.spots.${r.spot}`))}</td>
              <td class="end num">${esc(r.potion)}</td>
              <td class="end">${itemList([r.reward])}</td>
            </tr>`,
          )
          .join('')}</tbody>
      </table>
      </div>
    </article>`,
  ).join('');

  $('#areas-body').innerHTML = `
    ${thresholds}
    <h3 class="sub-title">${esc(t('areas.keyPotionTitle'))}</h3>
    <p class="muted sub-intro">${esc(t('areas.keyPotionNote'))}</p>
    <div class="key-potion-grid">${keyPotions}</div>`;
}

/* ---------- 大門與鑰匙 ---------- */

function renderGates() {
  const col = (kind) => {
    const keyIcon = kind === 'bronze' ? 'i-rustyKey' : 'i-goldKey';
    return `<article class="gate-col gate-col--${kind}">
      <h3 class="gate-col__title">${icon(keyIcon)} ${esc(t(`gates.${kind}`))}</h3>
      <ol class="gate-list" role="list">
        ${GATES[kind]
          .map(
            (g) => `<li class="card gate">
              <header class="gate__head">
                <span class="gate__no">${g.no}</span>
                <span class="gate__island">${esc(t('common.island', { n: g.island }))}</span>
                <span class="gate__cost"><strong>${g.cost}</strong> ${esc(t(`gates.${kind}Unit`))}</span>
              </header>
              <div class="gate__body">
                ${icon(`g-${g.scene}`, 'gate__art')}
                ${itemList(g.rewards)}
              </div>
            </li>`,
          )
          .join('')}
      </ol>
    </article>`;
  };
  const keys = (kind) => sum(GATES[kind].map((g) => g.cost));
  $('#gates-body').innerHTML = `
    <div class="gate-grid">${col('bronze')}${col('gold')}</div>
    <p class="note">${esc(t('gates.totalNote', { bronze: keys('bronze'), gold: keys('gold') }))}</p>`;
}

/* ---------- 怪物 ---------- */

let monsterZone = 'all';

function renderMonsters() {
  const zones = ['all', 2, 3, 4, 5];
  const list = MONSTERS.filter((m) => monsterZone === 'all' || m.zone === monsterZone);
  const grandTotal = sum(list.map((m) => m.total));

  $('#monsters-body').innerHTML = `
    <div class="toolbar">
      <div class="segmented" role="group" aria-label="${esc(t('monsters.filter'))}">
        ${zones
          .map(
            (z) => `<button type="button" class="segmented__btn" data-zone="${z}" aria-pressed="${z === monsterZone}">
              ${esc(z === 'all' ? t('common.all') : t('common.zone', { n: z }))}</button>`,
          )
          .join('')}
      </div>
      <p class="summary">${esc(t('monsters.summary', { count: list.length }))} ${figure(grandTotal, 'num--strong')}</p>
    </div>
    <div class="monster-grid">${list.map(monsterCard).join('')}</div>`;
}

function monsterCard(m) {
  const name = t(`monsters.names.${m.name}`);
  const badges = [
    m.priority && `<span class="tag tag--priority">${esc(t('monsters.priority'))}</span>`,
    m.mustPass && `<span class="tag tag--must">${esc(t('monsters.mustPass'))}</span>`,
  ].filter(Boolean).join('');
  const final = m.finalKey ? `<p>${esc(t(m.finalKey))}</p>` : itemList(m.final);

  return `<article class="card monster${m.priority ? ' monster--priority' : ''}" data-zone="${m.zone}">
    <header class="monster__head">
      <div class="monster__avatar">
        ${icon(`m-${m.name}`, 'monster__art')}
        <span class="monster__no">${m.no}</span>
      </div>
      <div>
        <h3 class="monster__name">${esc(name)}</h3>
        <p class="monster__zone"><span class="zone-dot" aria-hidden="true"></span>${esc(t('common.zone', { n: m.zone }))}</p>
      </div>
      <div class="monster__badges">${badges}</div>
    </header>
    <div class="table-wrap">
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
    </div>
    <div class="monster__final">
      <h4>${esc(t('monsters.final'))}</h4>
      ${final}
    </div>
    <footer class="monster__total">
      <span>${esc(t('monsters.total'))}</span>
      ${figure(m.total, 'num--lg')}
    </footer>
  </article>`;
}

/* ---------- 語言選單 ---------- */

function renderLangMenu() {
  $('#lang-menu').innerHTML = LANGUAGES.map(
    (l) => `<li><button type="button" lang="${l.code}" data-lang="${l.code}"
      aria-current="${l.code === getLanguage()}">${esc(l.label)}</button></li>`,
  ).join('');
  $('#lang-current').textContent = LANGUAGES.find((l) => l.code === getLanguage())?.label ?? '';
}

/* ---------- 主繪製（順序與頁面區塊相同） ---------- */

function renderAll() {
  renderLangMenu();
  renderStrategy();
  renderPotions('zone4');
  renderPotions('zone5');
  renderHidden();
  renderGates();
  renderAreas(); // 區域門檻併在大門與鑰匙區塊下方
  renderMonsters();
  $('#year').textContent = new Date().getFullYear();
}

async function changeLanguage(code) {
  const run = async () => { if (await setLanguage(code)) renderAll(); };
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
    changeLanguage(langBtn.dataset.lang);
    return;
  }
  const seg = e.target.closest('.segmented__btn[data-zone]');
  if (seg) {
    monsterZone = seg.dataset.zone === 'all' ? 'all' : Number(seg.dataset.zone);
    renderMonsters();
    $(`.segmented__btn[data-zone="${seg.dataset.zone}"]`)?.focus();
    return;
  }
  const tab = e.target.closest('.tab[data-group]');
  if (tab) selectTab(tab.dataset.group, Number(tab.dataset.idx));
});

// 分頁鍵盤操作（WAI-ARIA Tabs pattern）
document.addEventListener('keydown', (e) => {
  const tab = e.target.closest?.('.tab[data-group]');
  if (!tab) return;
  const group = tab.dataset.group;
  const n = tabs[group].count();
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

/* ---------- 啟動 ---------- */

// 不用 top-level await，讓 iOS 15 以前的 Safari / LINE 內建瀏覽器也能執行
injectSprite();
setLanguage(detectLanguage()).then(() => {
  renderAll();
  // 內容是 JS 產生的，載入後再捲到網址上的區塊（#zone4 等）
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
});
