# CLAUDE.md — 魔法王國資訊站

Coin Master「魔法王國（Magical Land）」活動的玩家攻略資訊網站。純靜態網站，部署在 GitHub Pages，**沒有建置步驟、沒有 npm 相依**。

## 專案結構

```
index.html            單頁入口（HTML 骨架 + data-i18n 標記）
assets/css/style.css  全部樣式（@layer 分層）
assets/js/app.js      主程式：繪製各區塊、事件委派
assets/js/i18n.js     i18n：語言偵測、載入 JSON、t()、套用 data-i18n
assets/js/data.js     所有遊戲資料（藥水、大門、怪物、語言清單）
assets/js/icons.js    SVG sprite：道具圖示（#i-{id}）、怪物造型（#m-{name}）、大門場景（#g-{scene}：arch／waterfall／lava）、網站 Logo 城堡（#i-castle，與 favicon.svg 相同造型），原創繪製
locales/*.json        9 種語言的翻譯字串
favicon.svg
.nojekyll             讓 GitHub Pages 跳過 Jekyll
```

## 本機預覽

ES Modules 與 `fetch()` 不能用 `file://` 開啟，請起一個靜態伺服器：

```bash
python -m http.server 8000
# 開 http://localhost:8000/?lang=en
```

## 必須維持的需求（不可移除）

1. **RWD**：手機（≥320px）到桌機都要正常；導覽列在 `width < 60rem` 時變第二列可水平捲動。
2. **9 種語言**：`zh-TW`（預設 / fallback）、`en`、`vi`、`ja`、`ko`、`th`、`id`、`es`、`pt`。語言清單在 `data.js` 的 `LANGUAGES`，選單顯示母語名稱。
3. **頁尾**：
   - 免責聲明分兩行（locale 字串內用 `\n`，CSS `white-space: pre-line`）。
   - 聯絡網頁開發者：LINE 社群邀請連結（`index.html` 內 `.site-footer__contact`），文字請使用者加入後標記 @CSL（`footer.contactLead / contactLink / contactAfter`）。
   - 署名 `© {year} 大佬群CSL製作`，`{year}` 由 `app.js` 以 `new Date().getFullYear()` 帶入（`#year`）。此文字**不翻譯**。
4. **浮水印**：`#top` 區塊中 `h1` 右側的縮小版 `.watermark` 斜放圓形印章（`rotate: 18deg`，雙圈框線、半透明，約 3.4–4.4rem），`.hero__title-wrap` 不換行讓印章固定貼在標題旁。文字固定為「大佬群 / CSL / 製作」，**不翻譯、不可刪除**。不要改回緞帶造型。
   - 網頁 `<title>`（`meta.title`）只放站名，**不要**加「大佬群CSL製作」。
5. **手機相容優先，現代寫法只當加分**（使用者會用 LINE 內建瀏覽器、舊版 iOS Safari 開）：
   - **不要用** CSS 巢狀、`@layer`、`@media (width < X)` 範圍語法、JS top-level await——舊瀏覽器會整段忽略或整支程式不跑，RWD 就壞掉。media query 一律用 `max-width` / `min-width`（斷點 959 / 767 / 479px）。
   - 核心顏色用 rgba，不依賴 `color-mix()`；排版不依賴 container queries、`:has()`。
   - 可以當加分：Popover API（`app.js` 有 `hidden` 屬性 fallback）、`@starting-style`、scroll-driven animation、View Transitions API（都包在 `@supports` 或功能偵測裡）。
   - 其他：原生 ES Modules、SVG sprite（`<use>` + CSS 自訂屬性換色）。不要引入框架或打包工具。
   - 改完要在 320 / 375 / 768px 寬、9 種語言檢查沒有橫向捲動。
6. **區塊順序**：攻略重點 → 第四區藥水 → 第五區藥水 → 隱藏旅程 → 大門與鑰匙（含區域門檻、鑰匙所需藥水，兩者是同一件事，不要再拆開）→ 怪物圖鑑（導覽列、首頁目錄 `.hero__toc`、`index.html` 的 section、`renderAll()` 都依此順序）。
7. **只有深色主題**：沒有亮色模式、沒有主題切換按鈕。
8. **圖示一律用 SVG**（`icons.js`），不要用 emoji 或遊戲官方圖片。
9. **字型**（Google Fonts 載入 Baloo 2 與 Chiron GoRound TC）：
   - 內文 `--font-body`：`"Chiron GoRound TC", "Noto Sans TC", "Microsoft JhengHei", -apple-system, "Segoe UI", sans-serif`
   - 標題／數字 `--font-display`：`"Baloo 2", "Chiron GoRound TC", -apple-system, "Segoe UI", sans-serif`
10. **文字顏色**：`--text` / `--muted` 取背景色 `#071c1d`（色相約 182°）的互補色相（約 2°，淡珊瑚粉），只調明度確保可讀；改背景色時要一起重算。

## 設計方向（以 unslop skill 監督）

- **方向**：夜晚叢林島嶼的藏寶路線圖。玩家用來規劃魔法王國路線：每條路要多少藥水、大門／怪物／隱藏任務給什麼。
- **攻略重點以圖為主**：任務路線用三張 SVG 小場景（`#s-route1/2/3`），藥水路線用「圖示＋短標籤」的流程（`strategy.*s` 短標籤），完整句子收在「看說明」`<details>` 裡。不要再改回大段文字。SVG 場景裡只放數字與符號，不放文字（避免翻譯問題）。
- **介面安靜**：背景、卡片、邊框、文字都來自 `style.css` tokens 的同一條中性色階；介面只有一個強調色 `--accent`（青綠），用在選取狀態、主要總數。
- **色彩只留給重點**：紅旗路線（藥水格子、`.flag-mark`、`.step--flag`）與 SVG 插圖（怪物、大門、首頁路線圖 `#hero-map`）。區域只用小色點 `.zone-dot`。
- **Signature**：紅旗記號只用在「屬於紅旗路線的步驟」，不要拿來當裝飾。
- 間距在 4px 格線（0.25rem 倍數）；圓角依尺寸：標籤 6、按鈕 8、卡片 14、面板 16，不要全部做成膠囊。
- 字重只用 400–600；不要漸層文字、漸層背景、發光、大寫加字距的標籤、驚嘆號、emoji。
- 首頁是左右分欄：左邊站名＋浮水印＋目錄，右邊路線圖 SVG。

## 已移除、不要加回的功能

- 資料日期顯示、「我的藥水」試算、各下注倍數總藥水比較長條圖、亮色模式。
- 首頁的大寫英文 eyebrow、毛玻璃捷徑卡片、金色漸層標題、漸層分頁按鈕。

## i18n 規則

- HTML 靜態文字：加 `data-i18n="section.key"`；屬性用 `data-i18n-attr="aria-label:key;title:key2"`。
- JS 動態文字：`t('section.key', { param })`，字串內用 `{param}` 佔位。
- **新增 key 時 9 個 locale 檔都要加**，key 結構必須完全一致（缺 key 會 fallback 到 zh-TW）。
- 語言決定順序：`?lang=` → `localStorage['magicland.lang']` → `navigator.languages` → `zh-TW`。切換語言會更新 `<html lang>` 與網址參數。
- 數字：完整數字用 `Intl.NumberFormat(目前語言)`；遊戲單位（K / M）用 `fmtGame()`，**無條件捨去**（1,267,000 → 1.26M），與原始表格一致。

## 資料規則（data.js）

- 道具一律用 id（`energy`、`bomb`、`goldKey`…），顯示名稱在 `locales/*.json` 的 `items`，圖示是 `icons.js` 的 `<symbol id="i-{id}">`。新增道具三處都要補；新增怪物種類要在 `icons.js` 加 `m-{name}`。
- 道具物件：`{ id, qty?, amount?, note?, isNew? }`；`qty` 顯示「×n」，`amount` 是數值（能量 10K、兔子幣 600）。
- `MONSTERS` 的順序依照原始圖表（2,3,4,5,6,7,8,10,11,9,12,13,14），不要自行排序。
- `POTIONS.zoneX[].flags` 為三個陣列，分別是 🚩0/3、🚩1/3、🚩2/3 每一格的藥水量。**更新數字後要驗證每欄加總等於來源表的小計**。
- 第五區 300K 🚩2/3 的最後三格是獨眼怪（`cyclops: { flag: 2, from: 6 }`）。
- `STRATEGY`：攻略重點的清單只放 i18n key，文字在 `locales/*.json` 的 `strategy.*`。
- `AREA_THRESHOLDS` / `KEY_POTIONS`：區域門檻與鑰匙所需藥水（地點名稱在 `areas.places.*` / `areas.spots.*`）。
- `HIDDEN_QUESTS`：隱藏旅程，步驟型態寫在 `data.js` 註解（進度、障礙物、獎勵、紅旗步驟、路線重疊、額外步驟）。`total` 用來源表的數字；區域總數存精確加總（2,178,000 → 顯示 2.17M）。**水晶任務步驟加總 547K ≠ 來源表 515K，已與使用者確認：顯示來源表的 515K，不要改成 547K**。

## 資料來源

- 大門與鑰匙：社群整理圖「Gates and Keys」。
- 怪物：「14 怪物版・兔子幣版本」表（網站上不顯示資料日期）。
- 藥水需求：`第四區.pdf`、`第五區.pdf`（魔法王國只走紅旗藥水需求・一般版）。
- 攻略重點：社群整理圖「魔法王國攻略重點」。
- 區域門檻、鑰匙所需藥水：「魔法王國各區域門檻獎勵表」（打怪一般版本）。
- 隱藏旅程：「若不解紅旗 300K，破隱藏任務」表（第四區、第五區）。

本站不使用遊戲官方圖片素材，怪物與道具皆為原創 SVG。

## 部署

推送到 `main` 分支即自動由 GitHub Pages（Deploy from branch: `main` / root）發佈。
