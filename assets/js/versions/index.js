// 魔法王國版本清單。每個版本是一個獨立設定檔（資料＋計算規則），app.js 只認得下面的共用結構：
//   id            網址 ?ver= 與 localStorage 用的代號
//   islandCount   島數
//   dateKey       適用日期（i18n key）
//   noteKey       首頁說明（i18n key）
//   heroMap       首頁路線圖 symbol id，或 null
//   sections      各區塊的 titleKey / introKey / noteKey
//   strategy      攻略重點，或 null
//   islands[]     { no, potions, hidden, thresholds, monsters, scene?, theme?, potionNoteKey? }
//   calc          { potionSubtotal, potionTotal, monsterTotal, potionIslandTotal? }，null 表示規則尚未設定
import v5 from './v5.js';
import v7 from './v7.js';

export const VERSIONS = [v5, v7];

/** 進站預設顯示的版本 */
export const DEFAULT_VERSION = '7';

/** 只存使用者自己按切換按鈕的選擇。舊的 'magicland.version' 會在進站時自動寫入，不代表使用者選過，所以不再讀取 */
const STORAGE_KEY = 'magicland.versionChoice';
const find = (id) => VERSIONS.find((v) => v.id === id);

/** 依 ?ver= → localStorage → 預設 的順序決定版本 */
export function detectVersion() {
  const fromUrl = find(new URL(location.href).searchParams.get('ver'));
  if (fromUrl) return fromUrl;
  try {
    const saved = find(localStorage.getItem(STORAGE_KEY));
    if (saved) return saved;
  } catch { /* 隱私模式等情況可能無法存取 */ }
  return find(DEFAULT_VERSION);
}

/** 記住選擇並更新網址（只動 ver 參數） */
export function rememberVersion(version) {
  try { localStorage.setItem(STORAGE_KEY, version.id); } catch { /* ignore */ }
  const url = new URL(location.href);
  url.searchParams.set('ver', version.id);
  history.replaceState(null, '', url);
}

/** 這個版本裡「有這類內容」的區（含尚未設定的 null） */
export const islandsWith = (version, field) => version.islands.filter((i) => i[field] !== undefined);
