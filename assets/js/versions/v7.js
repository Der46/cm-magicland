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
 *  以使用者提供的試算表為準，12 欄中 11 欄的小計與步驟加總一致。
 *  15K–80K 的 🚩0/3 表上寫 36,000（只加到最後兩步），步驟加總是 100,000；以步驟加總為準，全島 1,285,500。 */
const ISLAND_3_POTIONS = [
  {
    label: '850–8.5K',
    reward: [{ id: 'bunnyCoin', amount: 200 }, { id: 'energyChest', note: '850–8.5K' }],
    flags: [
      [1000, 2000, 3000],
      [2500, 2300, 3200, 2500, 3500, 2000, 4000, 2000, 3000, 5000, 6500],
      [2500, 4000, 5500, 8000, 6000, 7000, 8000, 9000, 11000],
    ],
  },
  {
    label: '2.8K–28K',
    reward: [{ id: 'energyChest', note: '2.8K–28K' }],
    flags: [
      [2000, 3500, 6000, 5000, 6000, 8000, 12000],
      [5000, 9000, 7500, 8000, 10000, 9000, 13000],
      [7000, 6000, 11000, 10000, 12000, 13000, 15000, 14000],
    ],
  },
  {
    label: '5K–99K',
    reward: [{ id: 'ghostChest', note: '5K–99K' }],
    flags: [
      [4500, 7000, 9000, 8000, 11000],
      [10000, 12000, 9000, 8500, 11000, 14000, 10000, 12000, 11000, 17000, 13000, 16000, 15000, 20000],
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

/** 第 4 島：來源「魔法王國第四區只走紅旗藥水需求（一般版）」（2026/12 版）。
 *  每欄加總都和表上的小計一致，全島 3,226,400。 */
const ISLAND_4_POTIONS = [
  {
    label: '5K',
    reward: [{ id: 'energy', amount: 5000 }],
    flags: [
      [3000, 4000, 4100, 4500, 4900, 5400, 6000, 6600, 7200, 8500, 11000, 14000, 18500],
      [7900, 10000, 12000, 16000, 20000, 25000, 27000],
      [12500, 17000, 23000],
    ],
  },
  {
    label: '10K',
    reward: [{ id: 'energyChest', note: '500–5K' }, { id: 'energy', amount: 10000 }],
    flags: [
      [4700, 5800, 6300],
      [5300, 6300, 6800, 7800, 8300, 9500, 10500, 12000, 12500, 15000, 15500],
      [15000, 15500, 18500, 20000, 21000, 24000, 26000, 30000, 32000, 35000, 40000, 42000],
    ],
  },
  {
    label: '25K',
    reward: [{ id: 'energy', amount: 25000 }],
    flags: [
      [40000, 42000, 9000, 10000, 12000, 13000],
      [11000, 13000, 14500, 15500, 18000, 19000, 22000, 24000, 27000, 29000, 33000, 35000, 38000],
      [35000, 41000, 44000, 47000, 55000, 60000, 70000, 75000, 80000, 86000],
    ],
  },
  {
    label: '40K',
    reward: [{ id: 'energyChest', note: '7K–11K' }, { id: 'energy', amount: 40000 }],
    flags: [
      [13000, 15000, 17000, 19000, 21000, 24000, 26000, 29000, 33000, 38000],
      [35000, 40000, 45000, 50000, 55000, 65000, 65000, 75000, 85000, 90000, 100000, 110000, 120000, 130000],
      [60000, 65000, 70000],
    ],
  },
];

/** 第 5 島：來源「魔法王國第五區只走紅旗藥水需求（一般版）」（2026/12 版）。
 *  每欄加總都和表上的小計一致，全島 4,533,500。 */
const ISLAND_5_POTIONS = [
  {
    label: '2.8K–28K',
    reward: [{ id: 'bunnyCoin', amount: 150 }, { id: 'energyChest', note: '2.8K–28K' }],
    flags: [
      [10500, 11000, 12000, 13500, 14500],
      [16000, 17000, 18500, 20000, 22000, 24000, 29000, 34000],
      [31000, 37000, 41000],
    ],
  },
  {
    label: '20K',
    reward: [{ id: 'energy', amount: 20000 }],
    flags: [
      [13000, 14500, 18000, 20000, 21000, 24000],
      [22000, 26000, 28000, 31000, 34000, 38000, 42000, 55000],
      [46000, 50000, 64000, 70000],
    ],
  },
  {
    label: '35K',
    reward: [{ id: 'bunnyCoin', amount: 500 }, { id: 'energy', amount: 35000 }],
    flags: [
      [61000, 66000, 22000, 24000, 25000, 27000, 29000, 33000, 36000, 49000],
      [40000, 44000, 54000, 60000, 77000, 95000],
      [67000, 85000, 100000, 110000, 110000, 100000, 120000],
    ],
  },
  {
    label: '65K',
    reward: [{ id: 'goldKey' }, { id: 'energy', amount: 65000 }],
    flags: [
      [30000, 31000, 32000, 33000, 38000, 46000],
      [36000, 43000, 51000, 57000, 70000, 75000],
      [65000, 75000, 90000, 95000, 100000, 120000, 135000, 150000, 170000, 200000, 180000, 210000],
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
    // 第 1、2 區不會有資料，所以不列出，頁面也不顯示
    {
      no: 3,
      scene: 's-isle-sakura', theme: 'sakura',
      potions: ISLAND_3_POTIONS, potionNoteKey: 'potions.measuredNote',
      hidden: null, thresholds: null, monsters: null,
    },
    {
      no: 4,
      scene: 's-isle-autumn', theme: 'autumn',
      potions: ISLAND_4_POTIONS, hidden: null, thresholds: null, monsters: null,
    },
    {
      no: 5,
      scene: 's-isle-snow', theme: 'snow',
      potions: ISLAND_5_POTIONS, hidden: null, thresholds: null, monsters: null,
    },
    {
      no: 6,
      scene: 's-isle-forest', theme: 'forest',
      potions: null, hidden: null, thresholds: null, monsters: null,
    },
    {
      no: 7,
      scene: 's-isle-lava', theme: 'lava',
      potions: null, hidden: null, thresholds: null, monsters: null,
    },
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
