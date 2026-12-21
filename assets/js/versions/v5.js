// 5 島版本（12/14 以前）。原始數字在 ../data.js，這裡只把它整理成「每區一筆」的共用結構，
// 並放 5 島自己的計算規則。欄位說明見 ./index.js。
import { MONSTERS, POTIONS, STRATEGY, HIDDEN_QUESTS, AREA_THRESHOLDS } from '../data.js';

const sum = (arr) => arr.reduce((a, b) => a + b, 0);
const thresholds = (no) => AREA_THRESHOLDS.find((z) => z.zone === no).rows;
const monsters = (no) => MONSTERS.filter((m) => m.zone === no);

export default {
  id: '5',
  islandCount: 5,
  dateKey: 'version.v5Date',
  noteKey: 'version.v5Note',
  heroMap: 'hero-map',

  sections: {
    potions: { titleKey: 'potions.title' },
    hidden: { introKey: 'hidden.intro', noteKey: 'hidden.tip' },
    gates: { introKey: 'gates.intro' },
    monsters: { introKey: 'monsters.intro', noteKey: 'monsters.potionNote' },
  },

  strategy: { ns: 'strategy', ...STRATEGY },

  // 沒寫的欄位＝這一區沒有這類資料（例如第一區沒有怪物），頁面不會顯示
  islands: [
    { no: 1, thresholds: thresholds(1) },
    { no: 2, thresholds: thresholds(2), monsters: monsters(2) },
    { no: 3, thresholds: thresholds(3), monsters: monsters(3) },
    {
      no: 4,
      potions: POTIONS.zone4,
      hidden: { ...HIDDEN_QUESTS.zone4, flagBet: '300K', noteKey: 'hidden.zone4Note' },
      thresholds: thresholds(4),
      monsters: monsters(4),
    },
    {
      no: 5,
      potions: POTIONS.zone5,
      hidden: { ...HIDDEN_QUESTS.zone5, flagBet: '300K', noteKey: 'hidden.zone5Note', totalNoteKey: 'hidden.excludesMonsters' },
      thresholds: thresholds(5),
      monsters: monsters(5),
    },
  ],

  calc: {
    /** 一個紅旗階段的小計 */
    potionSubtotal: (cells) => sum(cells),
    /** 一個下注倍數的總計 */
    potionTotal: (tier) => sum(tier.flags.flat()),
    /** 一組怪物的建議藥水總量 */
    monsterTotal: (list) => sum(list.map((m) => m.total)),
  },
};
