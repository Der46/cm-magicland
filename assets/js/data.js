// 魔法王國資料 — 所有數字皆來自社群整理的原始圖表 / PDF（見 CLAUDE.md「資料來源」）。
// 文字一律以 i18n key 表示，實際顯示文字在 /locales/*.json；圖示在 icons.js（SVG sprite）。

/**
 * 道具：{ id, qty?, amount?, note?, isNew? }
 *  - qty    → 顯示「名稱 ×qty」
 *  - amount → 顯示「名稱 amount」（能量、兔子幣、寶石等數值型）
 *  - note   → 額外說明（原樣字串，例如 '×2'、'5–12'）
 */

/** 大門與鑰匙 */
export const GATES = {
  bronze: [
    { no: 1, island: 2, scene: 'arch', cost: 2, rewards: [{ id: 'chest', qty: 3 }, { id: 'diamondCard' }, { id: 'seasonCard' }] },
    { no: 2, island: 3, scene: 'waterfall', cost: 5, rewards: [{ id: 'bomb', qty: 3, note: '×2' }, { id: 'cannon', qty: 3 }] },
    { no: 3, island: 4, scene: 'waterfall', cost: 15, rewards: [{ id: 'lightningChest', qty: 2 }, { id: 'energy', amount: 10_000, qty: 2 }, { id: 'goldKey', qty: 1 }] },
    { no: 4, island: 4, scene: 'waterfall', cost: 10, rewards: [{ id: 'bunnyCoin', amount: 600, qty: 2 }, { id: 'lightningChest', qty: 2 }, { id: 'purpleChest', qty: 1 }] },
  ],
  gold: [
    { no: 1, island: 2, scene: 'arch', cost: 3, rewards: [{ id: 'purpleChest', qty: 3 }, { id: 'thunderCoin', qty: 3 }] },
    { no: 2, island: 3, scene: 'waterfall', cost: 2, rewards: [{ id: 'redCrownChest', qty: 4 }, { id: 'jesterChest', qty: 1 }] },
    { no: 3, island: 4, scene: 'waterfall', cost: 5, rewards: [{ id: 'purpleChest', qty: 4 }, { id: 'energy', amount: 10_000 }] },
    { no: 4, island: 5, scene: 'lava', cost: 7, rewards: [{ id: 'bunnyCoin', amount: 400, qty: 2 }, { id: 'mystery', qty: 3 }] },
    { no: 5, island: 5, scene: 'lava', cost: 10, rewards: [{ id: 'lightningChest', qty: 5 }] },
  ],
};

/** 怪物（14 怪物版・兔子幣版本；不含第一區共 13 隻） */
export const MONSTERS = [
  {
    zone: 2, no: 2, name: 'chief', total: 61_000,
    stages: [
      { hp: 6_000, reward: [{ id: 'energy', amount: 600 }], cost: 12_000 },
      { hp: 10_000, reward: [{ id: 'energy', amount: 1_000 }], cost: 22_000 },
      { hp: 15_000, reward: [{ id: 'jesterChest', qty: 1 }], cost: 27_000 },
    ],
    final: [{ id: 'gems', amount: 100 }, { id: 'chest', qty: 3 }],
  },
  {
    zone: 3, no: 3, name: 'maskPriest', priority: true, total: 175_000,
    stages: [
      { hp: 16_000, reward: [{ id: 'bomb', qty: 1 }], cost: 31_000 },
      { hp: 28_000, reward: [{ id: 'bomb', qty: 2 }], cost: 58_000 },
      { hp: 36_000, reward: [{ id: 'rustyKey', qty: 1 }], cost: 86_000 },
    ],
    final: [{ id: 'bomb', qty: 3 }, { id: 'rustyKey', qty: 2 }],
  },
  {
    zone: 3, no: 4, name: 'maskPriest', total: 609_000,
    stages: [
      { hp: 60_000, reward: [{ id: 'blueCrownChest', qty: 1 }], cost: 121_000 },
      { hp: 95_000, reward: [{ id: 'thunderCoin', qty: 1 }], cost: 182_000 },
      { hp: 140_000, reward: [{ id: 'thunderCoin', qty: 3 }], cost: 306_000 },
    ],
    final: [{ id: 'thunderCoin', qty: 2 }, { id: 'bomb', qty: 2 }],
  },
  {
    zone: 3, no: 5, name: 'maskPriest', total: 200_000,
    stages: [
      { hp: 15_000, reward: [{ id: 'goldCard', qty: 1 }], cost: 30_000 },
      { hp: 30_000, reward: [{ id: 'blueCard', qty: 1 }], cost: 59_000 },
      { hp: 55_000, reward: [{ id: 'jokerCard', qty: 1 }], cost: 111_000 },
    ],
    final: [{ id: 'seasonChest', qty: 2 }, { id: 'jokerCard', qty: 1 }],
  },
  {
    zone: 4, no: 6, name: 'vineChucky', total: 653_000,
    stages: [
      { hp: 70_000, reward: [{ id: 'bomb', qty: 1 }], cost: 136_000 },
      { hp: 100_000, reward: [{ id: 'bomb', qty: 2 }], cost: 227_000 },
      { hp: 155_000, reward: [{ id: 'goldKey', qty: 1 }], cost: 290_000 },
    ],
    final: [{ id: 'bomb', qty: 2 }, { id: 'goldKey', qty: 2 }],
  },
  {
    zone: 4, no: 7, name: 'vineChucky', total: 1_610_000,
    stages: [
      { hp: 150_000, reward: [{ id: 'redCrownChest', qty: 1 }], cost: 322_000 },
      { hp: 250_000, reward: [{ id: 'energy', amount: 20_000 }], cost: 508_000 },
      { hp: 365_000, reward: [{ id: 'energy', amount: 25_000 }], cost: 780_000 },
    ],
    final: [{ id: 'jesterChest', qty: 2 }, { id: 'jokerCard', qty: 1 }, { id: 'royalChest', qty: 1 }],
  },
  {
    zone: 4, no: 8, name: 'vineChucky', priority: true, total: 597_000,
    stages: [
      { hp: 60_000, reward: [{ id: 'bomb', qty: 1 }], cost: 128_000 },
      { hp: 95_000, reward: [{ id: 'bomb', qty: 2 }], cost: 185_000 },
      { hp: 140_000, reward: [{ id: 'cannon', qty: 1 }], cost: 284_000 },
    ],
    final: [{ id: 'bomb', qty: 14 }, { id: 'cannon', qty: 2 }],
  },
  {
    zone: 5, no: 10, name: 'lavaMonster', total: 1_100_000,
    stages: [
      { hp: 110_000, reward: [{ id: 'blueCard', qty: 1 }], cost: 200_000 },
      { hp: 185_000, reward: [{ id: 'energy', amount: 10_000 }], cost: 383_000 },
      { hp: 250_000, reward: [{ id: 'energy', amount: 25_000 }], cost: 520_000 },
    ],
    final: [{ id: 'blueCard', qty: 1 }, { id: 'seasonChest', qty: 1 }, { id: 'energy', amount: 5_000, qty: 2 }],
  },
  {
    zone: 5, no: 11, name: 'lavaMonster', total: 1_400_000,
    stages: [
      { hp: 140_000, reward: [{ id: 'redCrownChest', qty: 1 }], cost: 280_000 },
      { hp: 225_000, reward: [{ id: 'goldKey', qty: 1 }], cost: 500_000 },
      { hp: 325_000, reward: [{ id: 'energy', amount: 25_000 }], cost: 660_000 },
    ],
    final: [{ id: 'goldKey', qty: 1 }, { id: 'redCrownChest', qty: 1 }, { id: 'bunnyCoin', amount: 250, qty: 2 }],
  },
  {
    zone: 5, no: 9, name: 'lavaMonster', total: 1_890_000,
    stages: [
      { hp: 180_000, reward: [{ id: 'goldKey', qty: 1 }], cost: 370_000 },
      { hp: 300_000, reward: [{ id: 'energy', amount: 15_000 }], cost: 630_000 },
      { hp: 420_000, reward: [{ id: 'energy', amount: 25_000 }], cost: 890_000 },
    ],
    final: [{ id: 'goldKey', qty: 2 }, { id: 'bunnyCoin', amount: 800, qty: 2 }],
  },
  {
    zone: 5, no: 12, name: 'lavaMonster', total: 3_210_000,
    stages: [
      { hp: 295_000, reward: [{ id: 'energy', amount: 15_000 }], cost: 540_000 },
      { hp: 515_000, reward: [{ id: 'energy', amount: 25_000 }], cost: 1_210_000 },
      { hp: 665_000, reward: [{ id: 'energy', amount: 35_000 }], cost: 1_460_000 },
    ],
    final: [{ id: 'bunnyCoin', amount: 600, qty: 3 }, { id: 'bunnyCoin', amount: 800, qty: 3 }],
  },
  {
    zone: 5, no: 13, name: 'lavaMonster', total: 4_110_000,
    stages: [
      { hp: 400_000, reward: [{ id: 'energy', amount: 30_000 }], cost: 900_000 },
      { hp: 675_000, reward: [{ id: 'energy', amount: 45_000 }], cost: 1_390_000 },
      { hp: 875_000, reward: [{ id: 'energy', amount: 65_000 }], cost: 1_820_000 },
    ],
    final: [{ id: 'lightningChest', note: '5–12' }, { id: 'bunnyCoin', amount: 600, qty: 3 }, { id: 'bunnyCoin', amount: 1_000, qty: 2 }],
  },
  {
    zone: 5, no: 14, name: 'cyclops', total: 1_230_000, mustPass: true,
    stages: [
      { hp: 125_000, reward: [{ id: 'bomb', qty: 2 }], cost: 250_000 },
      { hp: 185_000, reward: [{ id: 'bomb', qty: 3 }], cost: 414_000 },
      { hp: 280_000, reward: [{ id: 'cannon', qty: 1 }], cost: 567_000 },
    ],
    finalKey: 'monsters.cyclopsFinal',
  },
];

/**
 * 只走紅旗的藥水需求（一般版）。
 * flags[0..2] 分別為 🚩0/3、🚩1/3、🚩2/3 階段，每個數字是一格需要的藥水。
 * 已用腳本驗證：各欄加總 = PDF 上的「小計」，各下注加總 = 「總計」。
 */
export const POTIONS = {
  zone4: [
    { bet: '10K', flags: [[2000, 3000, 3000, 6000, 4000, 7000, 5000], [8000, 10000, 6000, 13000, 8000, 16000, 12000, 15000], [17000, 20000, 25000, 45000, 35000, 60000, 65000]] },
    { bet: '20K', flags: [[8000, 9500, 10000, 12000, 9000, 13000], [11000, 12000, 10000, 12000, 14000, 13000, 20000, 13000, 20000], [12000, 12000, 18000, 30000, 20000, 45000, 20000, 45000, 55000, 30000, 40000, 60000, 40000, 65000, 90000, 120000]] },
    { bet: '35K', flags: [[10000, 15000, 11000, 16000, 12000, 20000, 22000], [18000, 17000, 18000, 25000, 18000, 20000, 37000], [30000, 32000, 25000, 50000, 32000, 37000, 70000, 55000, 70000, 85000, 100000, 60000, 82000, 110000, 95000, 130000, 100000, 150000]] },
    { bet: '70K', flags: [[12000, 15000, 12000, 25000, 36000], [15000, 40000, 50000, 70000, 48000, 70000, 44000, 70000, 60000], [55000, 90000, 80000, 70000, 90000, 100000, 77000, 110000, 85000, 120000, 100000, 90000, 200000]] },
  ],
  zone5: [
    { bet: '40K', flags: [[40000, 55000], [52000, 45000, 54000, 37000, 43000, 50000, 67000, 88000, 88000], [75000, 70000, 80000, 100000, 120000, 100000, 125000]] },
    { bet: '65K', flags: [[75000, 90000, 120000, 30000, 32000, 34000, 36000, 50000, 50000, 55000, 70000, 90000, 100000], [45000, 55000, 65000, 85000, 70000, 80000, 100000, 130000, 180000, 200000], [150000, 130000, 180000, 240000, 240000]] },
    { bet: '100K', flags: [[180000, 50000, 60000, 85000, 110000, 90000, 120000, 140000], [75000, 100000, 80000, 100000, 130000, 150000, 70000, 120000, 150000], [80000, 85000, 95000, 100000, 150000, 180000, 230000, 175000, 200000, 300000]] },
    // 300K 🚩2/3 最後三格（250K / 414K / 567K）是獨眼怪（10 倍直走測試）
    { bet: '300K', flags: [[100000, 190000, 130000, 160000, 200000, 150000, 180000, 220000, 250000], [250000, 300000, 160000, 200000, 260000, 260000, 330000, 400000, 400000, 650000, 650000], [450000, 550000, 600000, 550000, 650000, 700000, 250000, 414000, 567000]], cyclops: { flag: 2, from: 6 } },
  ],
};

export const LANGUAGES = [
  { code: 'zh-TW', label: '中文' },
  { code: 'en', label: 'English' },
  { code: 'vi', label: 'Tiếng Việt' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
  { code: 'th', label: 'ไทย' },
  { code: 'id', label: 'Bahasa Indonesia' },
  { code: 'es', label: 'Español' },
  { code: 'pt', label: 'Português' },
];

/* =========================================================
   區域門檻與鑰匙藥水（來源：「魔法王國各區域門檻獎勵表」打怪一般版本）
   ========================================================= */

/** 各區域門檻獎勵：place 為 i18n key（areas.places.*），keys 為開啟需要的鑰匙 */
export const AREA_THRESHOLDS = [
  { zone: 1, rows: [{ place: 'bomb', keys: { id: 'blueKey', qty: 1 } }] },
  { zone: 2, rows: [
    { place: 'thunderZone', keys: { id: 'goldKey', qty: 3 } },
    { place: 'seasonAlbum', keys: { id: 'rustyKey', qty: 3 } },
  ] },
  { zone: 3, rows: [
    { place: 'cannonZone', keys: { id: 'rustyKey', qty: 5 } },
    { place: 'jokerZone', keys: { id: 'goldKey', qty: 2 } },
  ] },
  { zone: 4, rows: [
    { place: 'thunderZone', keys: { id: 'goldKey', qty: 5 } },
    { place: 'purpleChestZone', keys: { id: 'rustyKey', qty: 10 } },
    { place: 'energyGoldKey', keys: { id: 'rustyKey', qty: 15 } },
  ] },
  { zone: 5, rows: [
    { place: 'thunderZone', keys: { id: 'goldKey', qty: 10 } },
    { place: 'mysteryEnergy', keys: { id: 'goldKey', qty: 7 } },
  ] },
];

/** 各區域鑰匙所需藥水：走完 300K 紅旗並撿完低門檻炸彈後，各地剩下的鑰匙門檻 */
export const KEY_POTIONS = [
  { zone: 2, rows: [
    { spot: 'octopus', potion: '50K', reward: { id: 'rustyKey', qty: 1 } },
    { spot: 'lizard', potion: '45K', reward: { id: 'rustyKey', qty: 1 } },
    { spot: 'octopus', potion: '110K', reward: { id: 'goldKey', qty: 1 } },
    { spot: 'obstacleLizard', potion: '20K+90K', reward: { id: 'goldKey', qty: 1 } },
    { spot: 'octopusLizard', potion: '20K+90K', reward: { id: 'goldKey', qty: 1 } },
  ] },
  { zone: 3, rows: [
    ...Array.from({ length: 4 }, () => ({ spot: 'trapLion', potion: '5K+50K', reward: { id: 'rustyKey', qty: 1 } })),
    ...Array.from({ length: 2 }, () => ({ spot: 'trapLion', potion: '30K+200K', reward: { id: 'goldKey', qty: 1 } })),
  ] },
  { zone: 4, rows: [
    { spot: 'fencePig', potion: '55K+55K', reward: { id: 'rustyKey', qty: '1+1' } },
    { spot: 'fencePig', potion: '55K+110K', reward: { id: 'rustyKey', qty: '1+2' } },
    { spot: 'fencePig', potion: '55K+110K', reward: { id: 'rustyKey', qty: '1+2' } },
    { spot: 'fencePig', potion: '10K+220K', reward: { id: 'goldKey', qty: 1 } },
  ] },
  { zone: 5, rows: [
    { spot: 'blackCart', potion: '240K', reward: { id: 'goldKey', qty: 1 } },
    { spot: 'woodFence', potion: '850K', reward: { id: 'goldKey', qty: 4 } },
  ] },
];

/* =========================================================
   隱藏旅程（來源：「若不解紅旗 300K，破隱藏任務」表）
   步驟型態：
     { p: '12/15', c: 12000, a: 3 }   進度步驟（a = 所在區域，之後的步驟沿用）
     { o: 'rabbit', c: 500 }          障礙物（hidden.obstacles.*）
     { r: [道具], hidden?: true }     步驟獎勵／隱藏獎勵（不耗藥水）
     { f: '0/3', c: 100000 }          300K 紅旗步驟（必經之路，與主線重疊）
     { f: '0/3', overlap: 'salamanders' }  與其他任務路線重疊（不另計藥水）
     { x: 'extraCrystal', p: '27/26', c: 70000 }  額外步驟（hidden.extra.*）
   total 為來源表的「藥水總需求」；水晶任務的步驟加總（547K）與來源表（515K）不同，已確認以來源表 515K 為準。
   ========================================================= */
export const HIDDEN_QUESTS = {
  zone4: {
    total: 2_178_000, // 來源表顯示 2.17M（無條件捨去）
    quests: [
      { id: 'rabbits', total: 73_500, reward: [{ id: 'potion', amount: 100_000 }], steps: [
        { p: '12/15', c: 12_000, a: 3 }, { p: '13/15', c: 12_000 }, { r: [{ id: 'energy', amount: 200 }] },
        { o: 'rabbit', c: 500 }, { p: '14/15', c: 12_000 }, { p: '15/15', c: 37_000, a: 4 },
      ] },
      { id: 'signs', total: 150_000, reward: [{ id: 'energy', amount: 3_500 }], steps: [
        { p: '7/9', c: 50_000, a: 4 }, { p: '8/9', c: 50_000 }, { r: [{ id: 'energyChest', note: '300–1.1K' }] }, { p: '9/9', c: 50_000 },
      ] },
      { id: 'trucks', total: 440_000, reward: [{ id: 'thunderCoin', qty: 3 }], steps: [
        { p: '4/7', c: 110_000, a: 4 }, { r: [{ id: 'energy', amount: 1_500 }] }, { r: [{ id: 'energyChest', note: '1.4K–14K' }], hidden: true },
        { p: '5/7', c: 110_000 }, { p: '6/7', c: 110_000 }, { r: [{ id: 'energyChest', note: '1.5K–3.5K' }] }, { p: '7/7', c: 110_000 },
      ] },
      { id: 'crates', total: 434_500, reward: [{ id: 'energyChest', note: '2.8K–28K' }], steps: [
        { p: '6/14', c: 13_500, a: 3 }, { p: '7/14', c: 13_500 }, { r: [{ id: 'energyChest', note: '200–700' }] },
        { p: '8/14', c: 13_500 }, { p: '9/14', c: 13_500 }, { o: 'plane', c: 2_000 }, { o: 'wolf', c: 5_000 },
        { p: '10/14', c: 13_500 }, { r: [{ id: 'energyChest', note: '100–5K' }] },
        { p: '11/14', c: 90_000, a: 4 }, { r: [{ id: 'energy', amount: 1_500 }] }, { p: '12/14', c: 90_000 },
        { p: '13/14', c: 90_000 }, { r: [{ id: 'energy', amount: 1_200 }] }, { p: '14/14', c: 90_000 },
      ] },
      { id: 'logs', total: 800_000, reward: [{ id: 'energy', amount: 10_000 }], steps: [
        { p: '2/5', c: 200_000, a: 4 }, { r: [{ id: 'bomb', qty: 5 }] }, { p: '3/5', c: 200_000 },
        { r: [{ id: 'energy', amount: 6_500 }], hidden: true }, { p: '4/5', c: 200_000 }, { r: [{ id: 'bomb', qty: 4 }] }, { p: '5/5', c: 200_000 },
      ] },
      { id: 'cones', total: 280_000, reward: [{ id: 'energyChest', note: '1.8K–18K' }], steps: [
        { p: '7/10', c: 70_000, a: 4 }, { p: '8/10', c: 70_000 }, { p: '9/10', c: 70_000 },
        { r: [{ id: 'energy', amount: 1_000 }] }, { p: '10/10', c: 70_000 },
      ] },
    ],
  },
  zone5: {
    total: 7_768_000, // 來源表顯示 7.76M（無條件捨去）
    quests: [
      { id: 'lavaFlowers', total: 373_000, reward: [{ id: 'cannon', qty: 1 }], steps: [
        { p: '2/8', c: 61_000 }, { p: '3/8', c: 61_000 }, { p: '4/8', c: 53_000 }, { p: '5/8', c: 53_000 },
        { p: '6/8', c: 53_000 }, { p: '7/8', c: 46_000 }, { p: '8/8', c: 46_000 },
      ] },
      { id: 'bombs', total: 180_000, reward: [{ id: 'energyChest', note: '7K–40K' }], steps: [
        { p: '9/20', c: 15_000 }, { r: [{ id: 'energyChest', note: '7K–11K' }], hidden: true },
        ...Array.from({ length: 11 }, (_, i) => ({ p: `${i + 10}/20`, c: 15_000 })),
      ] },
      { id: 'statues', total: 1_115_000, reward: [{ id: 'energy', amount: 10_000 }], steps: [
        { p: '1/3', c: 345_000 }, { r: [{ id: 'energyChest', note: '3K–40K' }], hidden: true },
        { p: '2/3', c: 370_000 }, { p: '3/3', c: 400_000 },
      ] },
      { id: 'salamanders', total: 2_810_000, reward: [{ id: 'energy', amount: 14_000 }], steps: [
        { p: '1/5', c: 190_000 }, { p: '2/5', c: 190_000 }, { p: '3/5', c: 180_000 }, { p: '4/5', c: 170_000 },
        { f: '0/3', c: 100_000 }, { f: '0/3', c: 190_000 }, { f: '0/3', c: 130_000 }, { f: '0/3', c: 160_000 }, { f: '0/3', c: 200_000 },
        { r: [{ id: 'bunnyCoin', amount: 900 }] },
        { f: '0/3', c: 150_000 }, { f: '0/3', c: 180_000 }, { f: '0/3', c: 220_000 },
        { f: '1/3', c: 250_000 }, { f: '1/3', c: 300_000 }, { p: '5/5', c: 200_000 },
      ] },
      { id: 'skulls', total: 1_650_000, reward: [{ id: 'lightningChest', note: '2–8' }], steps: [
        { p: '4/11', c: 130_000 }, { p: '5/11', c: 130_000 }, { p: '6/11', c: 95_000 }, { p: '7/11', c: 95_000 },
        { p: '8/11', c: 60_000 }, { p: '9/11', c: 60_000 }, { f: '0/3', overlap: 'salamanders' },
        { r: [{ id: 'bunnyCoin', amount: 1_000 }] },
        { f: '1/3', c: 160_000 }, { f: '1/3', c: 200_000 }, { f: '1/3', c: 260_000 },
        { p: '10/11', c: 230_000 }, { p: '11/11', c: 230_000 },
      ] },
      { id: 'crystals', total: 515_000, reward: [{ id: 'energy', amount: 10_000 }], noteKey: 'hidden.crystalsNote', steps: [
        { p: '21/26', c: 16_000, a: 3 }, { p: '22/26', c: 16_000 },
        { p: '23/26', c: 90_000, a: 5 }, { p: '24/26', c: 90_000 }, { p: '25/26', c: 70_000 },
        { o: 'rabbit', c: 30_000 }, { p: '26/26', c: 70_000 },
        { r: [{ id: 'bomb', qty: 3 }] }, { r: [{ id: 'cannon', qty: 1 }] },
        { x: 'extraCrystal', p: '27/26', c: 70_000 },
        { f: '0/3', overlap: 'salamanders' }, { f: '1/3', overlap: 'skulls' },
        { x: 'extraCrystal', p: '28/26', c: 95_000 },
      ] },
    ],
    /** 另外兩項任務（龍的藥水算在 7.76M 內；擊敗敵人的藥水見怪物圖鑑，不含在內） */
    extras: [
      { id: 'dragon', c: 1_125_000, reward: [{ id: 'energy', amount: 30_000 }] },
      { id: 'enemies', reward: [{ id: 'energy', amount: 75_000 }] },
    ],
  },
};

/**
 * 攻略重點：以圖為主、字為輔。
 *  - key   → 完整說明（locales 的 strategy.*，收在「看說明」裡）
 *  - short → 圖下方的短標籤（strategy.*s）
 *  - icon / scene → icons.js 的 SVG
 */
export const STRATEGY = {
  route: [
    { key: 'route1', scene: 's-route1' },
    { key: 'route2', scene: 's-route2' },
    { key: 'route3', scene: 's-route3' },
  ],
  rich: [
    { key: 'rich1', icon: 'i-flag' },
    { key: 'rich2', icon: 'i-bomb' },
    { key: 'rich3', icon: 'i-scroll' },
    { key: 'rich4', icon: 'm-lavaMonster' },
    { key: 'rich5', icon: 'i-gift' },
    { key: 'rich6', icon: 'i-goldKey' },
    { key: 'rich7', icon: 'i-vase' },
  ],
  poor: [
    { key: 'poor1', icon: 'i-flag' },
    { key: 'poor2', icon: 'i-scroll' },
    { key: 'poor3', icon: 'i-choose' },
    { key: 'poor4', icon: 'i-table' },
  ],
  tips: [
    { key: 'tip1', icon: 'i-cannon' },
    { key: 'tip2', icon: 'i-rustyKey' },
    { key: 'tip3', icon: 'i-potion' },
  ],
  legend: [
    { icon: 'i-flag', key: 'legendFlag' },
    { icon: 'i-bomb', key: 'legendBomb' },
    { icon: 'i-rustyKey', key: 'legendKey' },
    { icon: 'i-tree', key: 'legendTree' },
    { icon: 'i-potion', key: 'legendPotion' },
  ],
  formula: [
    { key: 'formula1', icon: 'i-door' },
    { key: 'formula2', icon: 'i-chest' },
    { key: 'formula3', icon: 'i-levelup' },
    { key: 'formula4', icon: 'i-map' },
    { key: 'formula5', icon: 'i-swords' },
  ],
};
