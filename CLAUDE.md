# CLAUDE.md — 魔法王國資訊站

Coin Master「魔法王國（Magical Land）」活動的玩家攻略資訊網站。純靜態網站，部署在 GitHub Pages，**沒有建置步驟、沒有 npm 相依**。

## 專案結構

```
index.html            單頁入口（HTML 骨架 + data-i18n 標記）
assets/css/style.css  全部樣式（@layer 分層）
assets/js/app.js      主程式：繪製各區塊、事件委派
assets/js/i18n.js     i18n：語言偵測、載入 JSON、t()、套用 data-i18n
assets/js/data.js     5 島版的遊戲資料（藥水、怪物、隱藏旅程、區域門檻、攻略重點）與語言清單
assets/js/versions/   版本設定：index.js（版本清單、預設版本、偵測與記住選擇）、v5.js、v7.js
assets/js/icons.js    SVG sprite：道具圖示（#i-{id}）、怪物造型（#m-{name}）、瀑布大門場景（#g-waterfall，首頁路線圖使用）、攻略重點小場景（#s-*）、網站 Logo 城堡（#i-castle，與 favicon.svg 相同造型），原創繪製
assets/js/lands.js   各區塊底部的背景地景（雪村、冰原、沼澤、遺跡、熔岩轉盤、榮耀殿堂），原創 SVG
assets/js/teams.js    大佬群 Logo 視窗（頁尾與標題旁印章共用）
mark.webp、team-*.webp 大佬群 logo 與四個隊伍截圖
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

## 版本：5 島與 7 島

- **5 島版**：12/14 以前。資料在 `data.js`，`versions/v5.js` 整理成每區一筆並放 5 島的計算規則。
- **7 島版**：12/14 起。資料與計算規則都在 `versions/v7.js`。目前只有第 3、4、5 島的藥水需求有資料，第 6–7 島與第 3–5 島的其他欄位是 `null`（尚未設定）。**第 1、2 區不會有資料**，已依使用者要求不列在 `islands`，不要加回（5 島版的第 1、2 區照常保留）。
- 兩版**完全獨立**：`v7.js` 不可 import `data.js` 的遊戲資料或 `v5.js` 的規則，也不要複製 5 島的數字當預設值。沒有來源的數字不可推測，保持 `null`。
- `app.js` 只透過目前版本 `V` 取資料，計算一律用 `calc('規則名', …)`；規則是 `null` 時顯示「尚未設定」，不產生數字。
- 欄位三態：`null`＝尚未設定（顯示待補）；有資料＝直接顯示；不寫該欄位＝這一區沒有這類內容。
- **補 7 島資料**：只改 `v7.js` 對應那一區的欄位（格式寫在檔頭），並補上 `calc` 的規則；新道具、怪物、地點、任務名稱再補 locales 與 icons。不用改 `index.html` 或 `app.js`。說明文字（`sections`、`strategy.ns`、`noteKey`）用 7 島自己的 i18n key，不要共用 5 島的。
- **第 3 島藥水**：以使用者提供的試算表為準，小計與總計一律由步驟加總計算。唯一不符的是 15K–80K 的 🚩0/3：表上小計 36,000 只加到最後兩步，步驟加總是 100,000，網站用 100,000（全島 1,285,500 → 1.28M，不是表上的 1.22M）。獎勵分頁用 `label` / `reward`，不是下注倍數；5K–99K 是「鬼寶箱」（`ghostChest`）。
- **第 4、5 島藥水**：來源是使用者提供的「紅旗藥水表 2026_12 版本」PDF，每欄加總與表上小計一致（第 4 島 3,226,400、第 5 島 4,533,500）。表上沒有「實測值」說明，所以不放 `potionNoteKey`。分頁的 `label` 用獎勵的主要數值，完整獎勵寫在 `reward`。
- **各島風格**：打開該島資料時，用 `scene`（`icons.js` 的原創 SVG 場景）與 `theme`（`style.css` 的 `.isle--{theme}` 色票）呈現，版面沿用同一套。第 3 島是日式庭園 `s-isle-sakura` / `sakura`。第 4 島是秋日農場 `s-isle-autumn` / `autumn`，第 5 島是冰雪村莊 `s-isle-snow` / `snow`，第 6 島是蘑菇森林 `s-isle-forest` / `forest`，第 7 島是熔岩火山 `s-isle-lava` / `lava`；都依使用者提供的遊戲世界地圖重畫，不放勾勾、獎勵與 GO 按鈕。藥水資料還是 `null` 的島（第 6、7 島）只顯示場景與待補說明。這是「介面只有一個強調色」的例外，只限該島的區塊內。
- 版本決定順序：`?ver=` → `localStorage['magicland.versionChoice']` → `DEFAULT_VERSION`（`versions/index.js`，目前是 `'7'`，使用者要求進站預設 7 島版）。**只有使用者按切換按鈕才會記住**，進站時不可自動寫入。
- 切換按鈕固定在頁首並標示適用日期。每個版本各自記住選到的區與下注倍數。
- 首頁右側：版本還有待補欄位時顯示「各區資料狀態」表，否則顯示 `heroMap` 路線圖。

## 必須維持的需求（不可移除）

1. **RWD**：手機（≥320px）到桌機都要正常；以手機為主要設計基準；導覽列在 1279px 以下變第二列可水平捲動，並標示目前區塊。頁首第一列固定是「首頁」連結（`.home-link`，回到 coin-schedule）｜站名｜語言按鈕；767px 以下版本切換移到第二列、導覽列左邊。
2. **9 種語言**：`zh-TW`（預設 / fallback）、`en`、`vi`、`ja`、`ko`、`th`、`id`、`es`、`pt`。語言清單在 `data.js` 的 `LANGUAGES`，選單顯示母語名稱。
3. **頁尾**：
   - 免責聲明分兩行（locale 字串內用 `\n`，CSS `white-space: pre-line`）。
   - 聯絡網頁開發者：LINE 社群邀請連結（`index.html` 內 `.site-footer__contact`），文字請使用者加入後標記 @CSL（`footer.contactLead / contactLink / contactAfter`）。
   - 署名 `Copyright © {year} 大佬群 製作`，「大佬群」是打開 Logo 視窗的按鈕（`.credit-btn`），`{year}` 由 `app.js` 以 `new Date().getFullYear()` 帶入（`#year`）。此文字**不翻譯**。
4. **浮水印**：`#top` 區塊中 `h1` 右側的縮小版 `.watermark` 斜放圓形印章（`rotate(18deg)`，雙圈框線、半透明，56–68px），`.hero__title-wrap` 不換行讓印章固定貼在標題旁。文字固定為「大佬群 / 製作」，**不翻譯、不可刪除**。印章是按鈕，點下打開大佬群 Logo 視窗。不要改回緞帶造型。
   - 網頁 `<title>`（`meta.title`）只放站名，**不要**加「大佬群製作」。
   - **開場動畫** `.splash`：每次開啟都播，寫在 `<body>` 最前面，由緊接的行內 script 移除（不等 `app.js`）。停留 1 秒後淡出，最晚 1.8 秒移除，點一下可跳過。
   - **大佬群 Logo 視窗** `#mk`（`teams.js`）：頁尾「大佬群」與印章（`data-open-teams`）共用。四個徽章熱區的百分比在 `style.css` 的 `.mk__spot--*`，換 logo 要重量。內容區必須是 `flex: 1 1 auto`，不可寫 `flex: 1`（iPhone Safari 會壓扁）。隊伍名稱與「大佬群」不翻譯。
   - 開場背景與視窗選中分頁的漸層、logo 與隊伍截圖（點陣圖）是使用者指定的例外，不要延伸到其他介面。
5. **手機相容優先，現代寫法只當加分**（使用者會用 LINE 內建瀏覽器、舊版 iOS Safari 開）：
   - **不要用** CSS 巢狀、`@layer`、`@media (width < X)` 範圍語法、JS top-level await——舊瀏覽器會整段忽略或整支程式不跑，RWD 就壞掉。media query 一律用 `max-width` / `min-width`（斷點 1279 / 959 / 767 / 600 / 479 / 359px）。
   - 核心顏色用 rgba，不依賴 `color-mix()`；排版不依賴 container queries、`:has()`。
   - 可以當加分：Popover API（`app.js` 有 `hidden` 屬性 fallback）、`@starting-style`、scroll-driven animation、View Transitions API（都包在 `@supports` 或功能偵測裡）。
   - 其他：原生 ES Modules、SVG sprite（`<use>` + CSS 自訂屬性換色）。不要引入框架或打包工具。
   - 改完要在 320 / 375 / 768px 寬、9 種語言、兩個版本檢查沒有橫向捲動。
   - **767px 以下的左右切換卡片**：隱藏旅程與怪物圖鑑用 `deck()` 一次顯示一張（CSS scroll-snap 滑動＋左右箭頭＋張數，頭尾相接），桌機維持格狀。同一疊的折疊會一起展開或收起。不要改回手機直向長列表。
   - **767px 以下的折疊**：隱藏任務的「各步驟藥水」、怪物的「各段血量與獎勵」用 `fold()` 收起，桌機直接攤開。總藥水量與最終／任務獎勵屬於核心內容，不可收進折疊。
   - 觸控元件（按鈕、分頁、折疊列）高度約 44px；分頁平均分滿整列，超過 5 個時改 4 欄多列。
6. **區塊順序**：攻略重點 → 藥水需求（第四、五區合併成一個區塊，用分頁切換；舊連結 `#zone4`、`#zone5` 會開到對應的區）→ 隱藏旅程 → 大門與鑰匙（**只放「各區域門檻獎勵」表**；島嶼大門卡片與各區域鑰匙所需藥水已依使用者要求移除，不要加回）→ 怪物圖鑑（導覽列、首頁目錄 `.hero__toc`、`index.html` 的 section、`renderAll()` 都依此順序）。
7. **只有深色主題**：沒有亮色模式、沒有主題切換按鈕。
8. **圖示一律用 SVG**（`icons.js`），不要用 emoji 或遊戲官方圖片（大佬群 logo 與隊伍截圖除外）。
9. **字型**（Google Fonts 載入 Baloo 2 與 Chiron GoRound TC）：
   - 內文 `--font-body`：`"Chiron GoRound TC", "Noto Sans TC", "Microsoft JhengHei", -apple-system, "Segoe UI", sans-serif`
   - 標題／數字 `--font-display`：`"Baloo 2", "Chiron GoRound TC", -apple-system, "Segoe UI", sans-serif`
10. **文字顏色**：`--text` / `--muted` 取背景色 `#1c163e`（色相約 249°）的互補色相（約 69°，淡象牙黃），只調明度確保可讀；改背景色時要一起重算。

## 設計方向（以 unslop skill 監督）

- **方向**：魔法王國的世界地圖（使用者指定參考 Magical Land 攻略圖的主題與配色）：紫色夜空、金色強調色、木頭路牌標題（`.section__head h2`）。玩家用來規劃魔法王國路線：每條路要多少藥水、大門／怪物／隱藏任務給什麼。
- **背景地景**：每個區塊底部放一條 `.land`（`lands.js`），順序是雪村 → 冰原 → 沼澤 → 遺跡 → 熔岩轉盤 → 榮耀殿堂。只放在內容下方，不可墊在文字後面。最前層地面用 `--next`（下一區的底色）接續；底色在 `style.css` 的 `--sky-*`。重要物件放在畫面中央 830 單位內，手機才看得到。
- **攻略重點以圖為主**：任務路線用三張 SVG 小場景（`#s-route1/2/3`），藥水路線用「圖示＋短標籤」的流程（`strategy.*s` 短標籤），完整句子收在「看說明」`<details>` 裡。不要再改回大段文字。SVG 場景裡只放數字與符號，不放文字（避免翻譯問題）。
- **介面安靜**：背景、卡片、邊框、文字都來自 `style.css` tokens 的同一條中性色階；介面只有一個強調色 `--accent`（金色），用在站名、選取狀態、主要總數。
- **色彩只留給重點**：紅旗路線（藥水格子、`.flag-mark`、`.step--flag`）與 SVG 插圖（怪物、大門、背景地景、首頁路線圖 `#hero-map`）。區域只用小色點 `.zone-dot`。
- **Signature**：紅旗記號只用在「屬於紅旗路線的步驟」，不要拿來當裝飾。
- 間距在 4px 格線（0.25rem 倍數）；圓角依尺寸：標籤 6、按鈕 8、卡片 14、面板 16，不要全部做成膠囊。
- 字重只用 400–600；不要漸層文字、漸層背景、發光、大寫加字距的標籤、驚嘆號、emoji。
- 首頁是左右分欄：左邊站名＋浮水印＋版本說明＋目錄，右邊路線圖 SVG 或各區資料狀態表；手機版路線圖縮成一條橫幅。

## 已移除、不要加回的功能

- 資料日期顯示、「我的藥水」試算、各下注倍數總藥水比較長條圖、亮色模式。
- 首頁的大寫英文 eyebrow、毛玻璃捷徑卡片、金色漸層標題、漸層分頁按鈕。

## i18n 規則

- HTML 靜態文字：加 `data-i18n="section.key"`；屬性用 `data-i18n-attr="aria-label:key;title:key2"`。
- JS 動態文字：`t('section.key', { param })`，字串內用 `{param}` 佔位。
- **新增 key 時 9 個 locale 檔都要加**，key 結構必須完全一致（缺 key 會 fallback 到 zh-TW）。
- 語言決定順序：`?lang=` → `localStorage['coin999_lang']`（所有攻略站共用，中文存 `zh-Hant`）→ 舊的 `localStorage['magicland.lang']`（只讀）→ `navigator.languages` → `zh-TW`。只有使用者按語言選單時才寫入 `coin999_lang`，並移除網址的 `?lang=`；進站時不可自動寫入。
- 用詞統一：同一個東西全站用同一個詞（非中文語言的生鏽／銅鑰匙統一用 `items.rustyKey` 的說法，區域統一用 `common.zone` 的說法）。短標籤以手機兩行內為目標，但不可省略原意。
- 數字：完整數字用 `Intl.NumberFormat(目前語言)`；遊戲單位（K / M）用 `fmtGame()`，**無條件捨去**（1,267,000 → 1.26M），與原始表格一致。

## 資料規則（data.js，5 島版）

- 道具一律用 id（`energy`、`bomb`、`goldKey`…），顯示名稱在 `locales/*.json` 的 `items`，圖示是 `icons.js` 的 `<symbol id="i-{id}">`。新增道具三處都要補；新增怪物種類要在 `icons.js` 加 `m-{name}`。
- 道具物件：`{ id, qty?, amount?, note?, isNew? }`；`qty` 顯示「×n」，`amount` 是數值（能量 10K、兔子幣 600）。
- `MONSTERS` 的順序依照原始圖表（2,3,4,5,6,7,8,10,11,9,12,13,14），不要自行排序。
- `POTIONS.zoneX[].flags` 為三個陣列，分別是 🚩0/3、🚩1/3、🚩2/3 每一格的藥水量。**更新數字後要驗證每欄加總等於來源表的小計**。
- 第五區 300K 🚩2/3 的最後三格是獨眼怪（`cyclops: { flag: 2, from: 6 }`）。
- `STRATEGY`：攻略重點的清單只放 i18n key，文字在 `locales/*.json` 的 `strategy.*`。
- `AREA_THRESHOLDS`：大門與鑰匙區塊的「各區域門檻獎勵」表（地點名稱在 `areas.places.*`）。
- `HIDDEN_QUESTS`：隱藏旅程，步驟型態寫在 `data.js` 註解（進度、障礙物、獎勵、紅旗步驟、路線重疊、額外步驟）。`total` 用來源表的數字；區域總數存精確加總（2,178,000 → 顯示 2.17M）。**水晶任務步驟加總 547K ≠ 來源表 515K，已與使用者確認：顯示來源表的 515K，不要改成 547K**。

## 資料來源

- 怪物：「14 怪物版・兔子幣版本」表（網站上不顯示資料日期）。
- 藥水需求：`第四區.pdf`、`第五區.pdf`（魔法王國只走紅旗藥水需求・一般版）。
- 攻略重點：社群整理圖「魔法王國攻略重點」。
- 大門與鑰匙（各區域門檻獎勵）：「魔法王國各區域門檻獎勵表」（打怪一般版本）。
- 7 島版第 4、5 島藥水：`第四.pdf`、`第五.pdf`（紅旗藥水表 2026_12 版本・一般版）。
- 7 島版第 3 島藥水：「魔法王國第三區只走紅旗藥水需求（一般版）」圖。
- 隱藏旅程：「若不解紅旗 300K，破隱藏任務」表（第四區、第五區）。

怪物與道具皆為原創 SVG，不使用遊戲官方圖片素材（大佬群 logo 與隊伍截圖由使用者提供）。

## 部署

推送到 `main` 分支即自動由 GitHub Pages（Deploy from branch: `main` / root）發佈。

## 分享預覽圖與相關工具

- `og.jpg`（1200×630）是貼到 LINE 時的預覽圖，由 `index.html` 的 `og:image` 引用；網址必須是完整網址。
- 頁尾的「相關工具」由 coin-schedule 的 `tools.js` 產生（14 站共用）；要改顯示哪些工具，改那個檔案的 `related`。本機單獨預覽這個 repo 時不會出現。
