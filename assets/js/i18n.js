// 輕量 i18n：載入 /locales/<code>.json，提供 t()、套用 [data-i18n] 與語言偵測。
import { LANGUAGES } from './data.js';

const FALLBACK = 'zh-TW';
// 與其他攻略站共用的語言設定（同網域）。中文一律存 zh-Hant；只有使用者自己選語言時才寫入
const STORAGE_KEY = 'coin999_lang';
const OLD_STORAGE_KEY = 'magicland.lang'; // 只讀，保留舊使用者的選擇
const cache = new Map();
let current = FALLBACK;
let dict = {};
let fallbackDict = {};

const supported = new Set(LANGUAGES.map((l) => l.code));

/** 語言代碼轉成本站支援的代碼（zh* → zh-TW、pt* → pt），不支援時回傳 undefined */
function normalize(code) {
  if (!code) return undefined;
  if (/^zh/i.test(code)) return 'zh-TW';
  if (/^pt/i.test(code)) return 'pt';
  return supported.has(code) ? code : undefined;
}

function readStored(key) {
  try { return normalize(localStorage.getItem(key)); } catch { return undefined; /* 隱私模式等情況可能無法存取 */ }
}

/** 各攻略站共用的語言選擇，沒選過時是 undefined */
export const sharedLanguage = () => readStored(STORAGE_KEY);

/** 記住使用者選的語言，並移除網址的 ?lang=，重新整理才不會變回去 */
export function rememberLanguage(code) {
  try { localStorage.setItem(STORAGE_KEY, code === 'zh-TW' ? 'zh-Hant' : code); } catch { /* ignore */ }
  const url = new URL(location.href);
  url.searchParams.delete('lang');
  history.replaceState(null, '', url);
}

/** 依 ?lang= → 共用 localStorage → 舊 localStorage → 瀏覽器語言 → 預設 的順序決定語言 */
export function detectLanguage() {
  const chosen = normalize(new URL(location.href).searchParams.get('lang'))
    || sharedLanguage() || readStored(OLD_STORAGE_KEY);
  if (chosen) return chosen;

  for (const tag of navigator.languages ?? [navigator.language]) {
    const lower = tag.toLowerCase();
    if (lower.startsWith('zh')) return 'zh-TW';
    const base = lower.split('-')[0];
    if (supported.has(base)) return base;
  }
  return FALLBACK;
}

async function load(code) {
  if (!cache.has(code)) {
    const res = await fetch(new URL(`../../locales/${code}.json`, import.meta.url));
    if (!res.ok) throw new Error(`Locale ${code} failed: ${res.status}`);
    cache.set(code, await res.json());
  }
  return cache.get(code);
}

const lookup = (obj, key) => key.split('.').reduce((o, k) => o?.[k], obj);

/** 取得翻譯字串，支援 {name} 參數 */
export function t(key, params = {}) {
  const raw = lookup(dict, key) ?? lookup(fallbackDict, key) ?? key;
  return String(raw).replace(/\{(\w+)\}/g, (_, k) => params[k] ?? `{${k}}`);
}

export const getLanguage = () => current;

let requestId = 0;

/** 切換語言；回傳 false 表示此次請求已被更新的請求取代（快速連點時避免舊結果覆蓋新結果） */
export async function setLanguage(code) {
  if (!supported.has(code)) code = FALLBACK;
  const id = ++requestId;
  const [next, fb] = await Promise.all([load(code), load(FALLBACK)]);
  if (id !== requestId) return false;
  [dict, fallbackDict] = [next, fb];
  current = code;

  document.documentElement.lang = code;
  applyStatic();
  return true;
}

/** 套用 HTML 上的靜態翻譯：data-i18n（textContent）、data-i18n-attr="attr:key;attr2:key2" */
export function applyStatic(root = document) {
  for (const el of root.querySelectorAll('[data-i18n]')) {
    el.textContent = t(el.dataset.i18n);
  }
  for (const el of root.querySelectorAll('[data-i18n-attr]')) {
    for (const pair of el.dataset.i18nAttr.split(';')) {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    }
  }
  document.title = t('meta.title');
}
