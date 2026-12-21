// 7 島版本（12/14 起）。與 5 島完全獨立：不要 import ../data.js 的遊戲資料，也不要沿用 v5.js 的計算規則。
//
// 欄位三種狀態：
//   null   → 尚未設定（頁面顯示待補）
//   有資料 → 直接顯示，不用改 app.js 或 index.html
//   刪掉該欄位 → 這一區沒有這類內容（頁面不顯示）
//
// 各欄位的格式（範例與道具寫法見 ../data.js 的註解）：
//   potions    [{ label: '2.8K–28K', reward: [道具], flags: [[🚩0/3 每格], [🚩1/3 每格], [🚩2/3 每格]] }]
//              （依下注倍數分的表用 bet: '10K' 取代 label / reward）
//   potionNoteKey  藥水表的備註（i18n key），可省略
//   scene, theme   這一島的場景（icons.js 的 symbol id）與配色（style.css 的 .isle--{theme}），可省略
//   hidden     { total, quests: [{ id, total, reward: [道具], steps: [步驟] }], extras?, flagBet?, noteKey?, totalNoteKey? }
//   thresholds [{ place, keys: { id: 'goldKey', qty: 3 } }]
//   monsters   [{ zone, no, name, total, stages: [{ hp, reward, cost }], final: [道具] }]

const sum = (arr) => arr.reduce((a, b) => a + b, 0);
const potionTotal = (tier) => sum(tier.flags.flat());

/** 第 3 島：來源「魔法王國第三區只走紅旗藥水需求（一般版）」。
 *  圖上有 6 欄的小計與步驟加總不同，已與使用者確認：以步驟加總為準（總計 1,236,000，不是圖上的 1.22M）。 */
const ISLAND_3_POTIONS = [
  {
    label: '850–8.5K',
    reward: [{ id: 'bunnyCoin', amount: 200 }, { id: 'energyChest', note: '850–8.5K' }],
    flags: [
      [1000, 2000, 3000],
      [2500, 2300, 3200, 2500, 3000, 4000, 2000, 3000, 5000, 6500],
      [2500, 4000, 5500, 8000, 6000, 8000, 9000, 11000],
    ],
  },
  {
    label: '2.8K–28K',
    reward: [{ id: 'energyChest', note: '2.8K–28K' }],
    flags: [
      [2000, 3500, 6000, 5000, 8000, 12000],
      [5000, 9000, 7500, 10000, 9000, 13000, 14000],
      [7000, 6000, 11000, 10000, 12000, 15000, 14000],
    ],
  },
  {
    label: '5K–99K',
    reward: [{ id: 'energyChest', note: '5K–99K' }],
    flags: [
      [4500, 7000, 9000, 8000, 11000],
      [10000, 12000, 9000, 8500, 11000, 14000, 10000, 11000, 17000, 13000, 16000, 20000],
      [11000, 12000, 12000, 14000, 16000, 20000, 30000],
    ],
  },
  {
    label: '15K–80K',
    reward: [{ id: 'energyChest', note: '15K–80K' }],
    flags: [
      [15000, 8000, 10000, 13000, 18000, 16000, 20000],
      [20000, 25000, 27000, 28000, 24000, 36000],
      [22000, 32000, 29000, 27000, 32000, 42000, 32000, 37000, 47000, 47000, 50000],
    ],
  },
];

export default {
  id: '7',
  islandCount: 7,
  dateKey: 'version.v7Date',
  noteKey: 'version.v7Note',
  heroMap: null, // 首頁路線圖（icons.js 的 symbol id）；資料補齊前顯示各區資料狀態表

  // 各區塊的說明文字；7 島的說明確定後再加 introKey / noteKey（locales 要新增自己的 key，不要共用 5 島的）
  sections: {
    potions: { titleKey: 'potions.title' },
    hidden: {},
    gates: {},
    monsters: {},
  },

  // 攻略重點：格式同 ../data.js 的 STRATEGY，另加 ns（locales 的 key 開頭，例如 'strategy7'）
  strategy: null,

  islands: [
    { no: 1, potions: null, hidden: null, thresholds: null, monsters: null },
    { no: 2, potions: null, hidden: null, thresholds: null, monsters: null },
    {
      no: 3,
      scene: 's-isle-sakura', theme: 'sakura',
      potions: ISLAND_3_POTIONS, potionNoteKey: 'potions.measuredNote',
      hidden: null, thresholds: null, monsters: null,
    },
    { no: 4, potions: null, hidden: null, thresholds: null, monsters: null },
    { no: 5, potions: null, hidden: null, thresholds: null, monsters: null },
    { no: 6, potions: null, hidden: null, thresholds: null, monsters: null },
    { no: 7, potions: null, hidden: null, thresholds: null, monsters: null },
  ],

  // 7 島自己的計算規則。null → 顯示「尚未設定」，不會產生數字。
  calc: {
    potionSubtotal: (cells) => sum(cells),
    potionTotal,
    /** 一島全部獎勵走完的總計 */
    potionIslandTotal: (tiers) => sum(tiers.map(potionTotal)),
    monsterTotal: null,
  },
};
