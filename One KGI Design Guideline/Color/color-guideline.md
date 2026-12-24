# Color 色彩規範

## 1. 用途說明

顏色分為兩層：

- **原始色票（Base Palette）**：品牌色盤的實際色碼，例如 `sky-blue-600 #0044AD`。
- **語意色（Semantic Token）**：依用途命名的顏色，例如「主要按鈕」`--color-container-general-active-primary`，背後引用原始色票。

元件一律使用**語意色**。切換 Light／Dark Mode 時，語意色會自動對應到不同的原始色票，元件不需要另外處理。

語意色依用途分為四類：

| 分類 | 用途 |
|---|---|
| Surface | 頁面背景 |
| Content | 文字、圖示 |
| Container | 按鈕、篩選器、卡片、標籤等元件的底色與線條 |
| Chart | 圖表 |

來源：Figma MDS_Foundation 變數（Light Mode.tokens.json／Dark Mode.tokens.json）

---

## 2. 原始色票 Base Palette

Light／Dark 兩種模式共用同一組原始色票。名稱帶 `D` 的色票（例如 `blue-300D`、`red-500D`）為 Dark Mode 專用色；帶百分比的色票（例如 `indigo-700D-50%`）為半透明色。

### Blue

| Token | 色碼 | CSS 變數 |
|---|---|---|
| blue-0 | #DCEAFF | `--color-blue-0` |
| blue-100 | #B8CCE4 | `--color-blue-100` |
| blue-200d | #729FEF | `--color-blue-200d` |
| blue-300d | #1877FF | `--color-blue-300d` |
| blue-500 | #04327A | `--color-blue-500` |
| blue-600 | #1F304D | `--color-blue-600` |

### Sky-Blue

| Token | 色碼 | CSS 變數 |
|---|---|---|
| sky-blue-0 | #F2F6FF | `--color-sky-blue-0` |
| sky-blue-0-75 | #F2F6FF / 75% | `--color-sky-blue-0-75` |
| sky-blue-100 | #E5F1FC | `--color-sky-blue-100` |
| sky-blue-200 | #CAE4FD | `--color-sky-blue-200` |
| sky-blue-300 | #96C8FA | `--color-sky-blue-300` |
| sky-blue-400 | #4E97FF | `--color-sky-blue-400` |
| sky-blue-500 | #3773DC | `--color-sky-blue-500` |
| sky-blue-600 | #0044AD | `--color-sky-blue-600` |

### Indigo

| Token | 色碼 | CSS 變數 |
|---|---|---|
| indigo-0 | #E5E9F6 | `--color-indigo-0` |
| indigo-100 | #CCD9EF | `--color-indigo-100` |
| indigo-200 | #8CA2DB | `--color-indigo-200` |
| indigo-300 | #5C7BCA | `--color-indigo-300` |
| indigo-400 | #3555C8 | `--color-indigo-400` |
| indigo-400d | #688FF3 | `--color-indigo-400d` |
| indigo-500 | #2130B1 | `--color-indigo-500` |
| indigo-600 | #020069 | `--color-indigo-600` |
| indigo-700d | #4F6294 | `--color-indigo-700d` |
| indigo-700d-50 | #4F6294 / 50% | `--color-indigo-700d-50` |
| indigo-700d-35 | #4F6294 / 35% | `--color-indigo-700d-35` |

### Green

| Token | 色碼 | CSS 變數 |
|---|---|---|
| green-0 | #EDF9EC | `--color-green-0` |
| green-100 | #D0F0D3 | `--color-green-100` |
| green-200 | #A4E1AC | `--color-green-200` |
| green-300 | #7DD189 | `--color-green-300` |
| green-400 | #5AC26B | `--color-green-400` |
| green-500 | #29A840 | `--color-green-500` |
| green-500d | #2EC44B | `--color-green-500d` |
| green-600 | #00892C | `--color-green-600` |
| green-700 | #09751C | `--color-green-700` |
| green-800 | #0B5C18 | `--color-green-800` |

### Teal

| Token | 色碼 | CSS 變數 |
|---|---|---|
| teal-0 | #F3FAF6 | `--color-teal-0` |
| teal-100 | #DDF4E8 | `--color-teal-100` |
| teal-200 | #BCE9D3 | `--color-teal-200` |
| teal-300 | #9EDEC0 | `--color-teal-300` |
| teal-400d | #6AE6AC | `--color-teal-400d` |
| teal-500 | #68C89E | `--color-teal-500` |
| teal-600 | #55A784 | `--color-teal-600` |
| teal-700 | #358364 | `--color-teal-700` |
| teal-800 | #25664D | `--color-teal-800` |
| teal-900 | #114532 | `--color-teal-900` |

### Yellow

| Token | 色碼 | CSS 變數 |
|---|---|---|
| yellow-0 | #FEFAEB | `--color-yellow-0` |
| yellow-100 | #FEF5CA | `--color-yellow-100` |
| yellow-200 | #FFF29B | `--color-yellow-200` |
| yellow-300 | #FFE669 | `--color-yellow-300` |
| yellow-400 | #FFD737 | `--color-yellow-400` |
| yellow-500 | #FFC505 | `--color-yellow-500` |
| yellow-600 | #D59902 | `--color-yellow-600` |
| yellow-700 | #AA7200 | `--color-yellow-700` |
| yellow-800 | #845403 | `--color-yellow-800` |

### Orange

| Token | 色碼 | CSS 變數 |
|---|---|---|
| orange-0 | #FEF8F1 | `--color-orange-0` |
| orange-100 | #FFDEAE | `--color-orange-100` |
| orange-300 | #FFBB8B | `--color-orange-300` |
| orange-400 | #FF833E | `--color-orange-400` |
| orange-500 | #FF4400 | `--color-orange-500` |
| orange-600 | #E24A00 | `--color-orange-600` |
| orange-700 | #C54800 | `--color-orange-700` |
| orange-800 | #9C3C00 | `--color-orange-800` |

### Red

| Token | 色碼 | CSS 變數 |
|---|---|---|
| red-0 | #FBEDE7 | `--color-red-0` |
| red-100 | #F6D4C5 | `--color-red-100` |
| red-200 | #FAAE97 | `--color-red-200` |
| red-300 | #E57C5C | `--color-red-300` |
| red-300d | #FF7461 | `--color-red-300d` |
| red-400 | #DD4F2C | `--color-red-400` |
| red-500 | #D42300 | `--color-red-500` |
| red-500d | #EE2626 | `--color-red-500d` |
| red-600 | #B01700 | `--color-red-600` |
| red-600d | #BD0000 | `--color-red-600d` |
| red-700 | #8D0E00 | `--color-red-700` |

### Grey

| Token | 色碼 | CSS 變數 |
|---|---|---|
| grey-0 | #FFFFFF | `--color-grey-0` |
| grey-0-30 | #FFFFFF / 30% | `--color-grey-0-30` |
| grey-100 | #F6F6F6 | `--color-grey-100` |
| grey-200 | #E2E2E2 | `--color-grey-200` |
| grey-400 | #A6A6A6 | `--color-grey-400` |
| grey-500 | #808080 | `--color-grey-500` |
| grey-600 | #626364 | `--color-grey-600` |
| grey-600d | #313845 | `--color-grey-600d` |
| grey-700 | #434343 | `--color-grey-700` |
| grey-700d | #393B3C | `--color-grey-700d` |

### Navy

| Token | 色碼 | CSS 變數 |
|---|---|---|
| navy-0 | #E5E8ED | `--color-navy-0` |
| navy-100 | #D0D6DE | `--color-navy-100` |
| navy-100d | #BEC6D3 | `--color-navy-100d` |
| navy-200 | #8994A5 | `--color-navy-200` |
| navy-300 | #5F6980 | `--color-navy-300` |
| navy-200d | #98A4B7 | `--color-navy-200d` |
| navy-400 | #4C5466 | `--color-navy-400` |
| navy-400d | #272D3D | `--color-navy-400d` |
| navy-500 | #041C43 | `--color-navy-500` |
| navy-500d | #15202B | `--color-navy-500d` |
| navy-600d | #030616 | `--color-navy-600d` |
| navy-600d-75 | #030616 / 75% | `--color-navy-600d-75` |

---

## 3. 語意色 Semantic Tokens

### Surface / Surface

| Token | 用途 | Light | Dark | CSS 變數 |
|---|---|---|---|---|
| surface-white | 主要背景 | grey-0 #FFFFFF | navy-600d #030616 | `--color-surface-white` |
| surface-blue | 主要背景 | sky-blue-0 #F2F6FF | navy-600d #030616 | `--color-surface-blue` |
| surface-blue-75 | 遮罩背景 (透明度 75%) | navy-600d-75 #030616 / 75% | navy-600d-75 #030616 / 75% | `--color-surface-blue-75` |
| surface-yellow | 次要背景 | orange-0 #FEF8F1 | blue-600 #1F304D | `--color-surface-yellow` |
| surface-grey | 次要背景、網頁 Footer | grey-100 #F6F6F6 | blue-600 #1F304D | `--color-surface-grey` |

### Content / General

| Token | 用途 | Light | Dark | CSS 變數 |
|---|---|---|---|---|
| content-general-primary | 標題、主要文字 | navy-600d #030616 | grey-0 #FFFFFF | `--color-content-general-primary` |
| content-general-secondary | 副標、次級文字 | navy-400 #4C5466 | navy-100 #D0D6DE | `--color-content-general-secondary` |
| content-general-tertiary | Placeholder | navy-200 #8994A5 | navy-200d #98A4B7 | `--color-content-general-tertiary` |
| content-general-active | Text Button、文字型 Tab | sky-blue-600 #0044AD | sky-blue-400 #4E97FF | `--color-content-general-active` |
| content-general-active-button-capsule | 膠囊型按鈕內文字、膠囊型 Tab 被選中文字 | sky-blue-600 #0044AD | grey-0 #FFFFFF | `--color-content-general-active-button-capsule` |
| content-general-active-multi-filter | 複合型篩選器被選中文字 | sky-blue-600 #0044AD | sky-blue-400 #4E97FF | `--color-content-general-active-multi-filter` |
| content-general-active-single-filter | 條件展開篩選器被選中文字（僅限於單一篩選條件時使用） | sky-blue-600 #0044AD | grey-0 #FFFFFF | `--color-content-general-active-single-filter` |
| content-general-light-active | 深色容器內文字 | grey-0 #FFFFFF | grey-0 #FFFFFF | `--color-content-general-light-active` |
| content-general-disabled | 禁用狀態中的文字 | grey-400 #A6A6A6 | navy-300 #5F6980 | `--color-content-general-disabled` |

### Content / Semantic

| Token | 用途 | Light | Dark | CSS 變數 |
|---|---|---|---|---|
| content-semantic-positive | 成功狀態文字（申購成功、扣款成功） | green-700 #09751C | green-500d #2EC44B | `--color-content-semantic-positive` |
| content-semantic-caution | 錯誤狀態文字 | red-500 #D42300 | red-500d #EE2626 | `--color-content-semantic-caution` |
| content-semantic-descend | 跌幅狀態文字（下跌） | green-600 #00892C | green-500d #2EC44B | `--color-content-semantic-descend` |
| content-semantic-ascend | 漲幅狀態文字（上漲） | red-500 #D42300 | red-500d #EE2626 | `--color-content-semantic-ascend` |
| content-semantic-buy-in-expenditure | 買進、支出、類別標籤 | red-500 #D42300 | red-500d #EE2626 | `--color-content-semantic-buy-in-expenditure` |
| content-semantic-sell-off-income | 賣出、收入、類別標籤（凱銀：收入以此色表示） | green-600 #00892C | green-500d #2EC44B | `--color-content-semantic-sell-off-income` |
| content-semantic-default | 持平狀態文字 | navy-400 #4C5466 | navy-100 #D0D6DE | `--color-content-semantic-default` |

### Content / Tag

| Token | 用途 | Light | Dark | CSS 變數 |
|---|---|---|---|---|
| content-tag-highlight | 特別強調 | sky-blue-500 #3773DC | sky-blue-400 #4E97FF | `--color-content-tag-highlight` |
| content-tag-default | 一般狀態 | navy-400 #4C5466 | navy-100 #D0D6DE | `--color-content-tag-default` |
| content-tag-caution | 錯誤警示 | red-500 #D42300 | red-500d #EE2626 | `--color-content-tag-caution` |
| content-tag-success | 成功狀態（申購成功、扣款成功） | green-500 #29A840 | green-500d #2EC44B | `--color-content-tag-success` |

### Container / General

| Token | 用途 | Light | Dark | CSS 變數 |
|---|---|---|---|---|
| container-general-active-primary | 主要按鈕 | sky-blue-600 #0044AD | blue-300d #1877FF | `--color-container-general-active-primary` |
| container-general-active-secondary | 膠囊型按鈕、次級資訊元件 | blue-0 #DCEAFF | blue-300d #1877FF | `--color-container-general-active-secondary` |
| container-general-active-corporate | 官網主要按鈕用色 | blue-500 #04327A | blue-300d #1877FF | `--color-container-general-active-corporate` |
| container-general-divider | 分隔內容線段、輸入型欄位底線 | grey-200 #E2E2E2 | indigo-700d-35 #4F6294 / 35% | `--color-container-general-divider` |
| container-general-input-line | 分隔內容線段、輸入型欄位底線 | grey-500 #808080 | navy-200d #98A4B7 | `--color-container-general-input-line` |
| container-general-disabled | 禁用狀態（用於按鈕、輸入型欄位底線） | grey-200 #E2E2E2 | grey-600d #313845 | `--color-container-general-disabled` |
| container-general-filter-active-blue | 複合型篩選器、膠囊型 Tab（用於「未選擇」的項目） | blue-0 #DCEAFF | blue-600 #1F304D | `--color-container-general-filter-active-blue` |
| container-general-filter-inactive-white | 條件展開篩選器「未選擇」之背景（僅限於單一篩選條件時使用） | grey-0 #FFFFFF | blue-600 #1F304D | `--color-container-general-filter-inactive-white` |
| container-general-filter-inactive-grey | 進階篩選條件（用於「未選擇」之選項，僅限用於白背景上） | grey-100 #F6F6F6 | indigo-700d-50 #4F6294 / 50% | `--color-container-general-filter-inactive-grey` |
| container-general-picker-bg-30 | 深色底卡片用選擇器 (例如：我的/帳務卡牌上的 Account Picker) | grey-0-30 #FFFFFF / 30% | grey-0-30 #FFFFFF / 30% | `--color-container-general-picker-bg-30` |
| container-general-option-selected-blue | 選項被選擇的背景底色（例如：Action Sheet 複選選項） | sky-blue-0 #F2F6FF | indigo-700d-50 #4F6294 / 50% | `--color-container-general-option-selected-blue` |
| container-general-light-active | 膠囊型 Tab（用於「已選擇」的項目） | grey-0 #FFFFFF | indigo-700d #4F6294 | `--color-container-general-light-active` |
| container-general-light-active-blue | 第三層使用元件（例如：卡片展開按鈕）、進階篩選條件 & 條件展開篩選器「已選擇」之背景（僅限於單一篩選條件時使用） | blue-0 #DCEAFF | indigo-700d #4F6294 | `--color-container-general-light-active-blue` |
| container-general-light-active-red | 用於特別標註錯誤、警示相關訊息的區塊底部顏色（例如：維持率不足） | red-0 #FBEDE7 | red-0 #FBEDE7 | `--color-container-general-light-active-red` |
| container-general-search-clear-button | 搜尋欄位清除按鈕 | navy-200 #8994A5 | navy-400 #4C5466 | `--color-container-general-search-clear-button` |

### Container / Semantic

| Token | 用途 | Light | Dark | CSS 變數 |
|---|---|---|---|---|
| container-semantic-positive | 成功狀態元件、類別標籤（申購成功、扣款成功） | green-700 #09751C | green-500 #29A840 | `--color-container-semantic-positive` |
| container-semantic-caution | 失敗用元件、警告／特殊提示用元件、類別標籤 | red-500 #D42300 | red-500 #D42300 | `--color-container-semantic-caution` |
| container-semantic-ascend | 漲幅用元件、類別標籤（上漲） | red-500 #D42300 | red-500d #EE2626 | `--color-container-semantic-ascend` |
| container-semantic-descend | 跌幅用元件、類別標籤（下跌） | green-600 #00892C | green-500d #2EC44B | `--color-container-semantic-descend` |
| container-semantic-buy-in-expenditure | 買進、支出、類別標籤 | red-500 #D42300 | red-500d #EE2626 | `--color-container-semantic-buy-in-expenditure` |
| container-semantic-sell-off-income | 賣出、收入、類別標籤 | green-600 #00892C | green-500d #2EC44B | `--color-container-semantic-sell-off-income` |
| container-semantic-default | 一般說明用元件、類別標籤 | navy-400 #4C5466 | navy-100d #BEC6D3 | `--color-container-semantic-default` |

### Container / Card

| Token | 用途 | Light | Dark | CSS 變數 |
|---|---|---|---|---|
| container-card-white | 一般卡片的背景用色 | grey-0 #FFFFFF | blue-600 #1F304D | `--color-container-card-white` |
| container-card-blue | 一般卡片的背景用色 | sky-blue-0 #F2F6FF | indigo-700d-50 #4F6294 / 50% | `--color-container-card-blue` |
| container-card-yellow | 一般卡片的背景用色 | orange-0 #FEF8F1 | indigo-700d-50 #4F6294 / 50% | `--color-container-card-yellow` |
| container-card-grey | 一般卡片的背景用色 | grey-100 #F6F6F6 | indigo-700d-50 #4F6294 / 50% | `--color-container-card-grey` |

> Content / Tag 的「錯誤警示」已由 `tag-error` 更名為 `tag-caution`，與 Figma 命名一致。舊名稱 `--color-content-tag-error` 暫時保留相容，請改用 `--color-content-tag-caution`。

---

## 4. 漲跌色

依台灣市場習慣，採用**紅漲綠跌**（與歐美相反）：

| 意義 | 顏色 | 文字色 | 元件色 |
|---|---|---|---|
| 漲幅（上漲） | 紅 | `--color-content-semantic-ascend` | `--color-container-semantic-ascend` |
| 買進、支出 | 紅 | `--color-content-semantic-buy-in-expenditure` | `--color-container-semantic-buy-in-expenditure` |
| 跌幅（下跌） | 綠 | `--color-content-semantic-descend` | `--color-container-semantic-descend` |
| 賣出、收入（凱銀：收入以此色表示） | 綠 | `--color-content-semantic-sell-off-income` | `--color-container-semantic-sell-off-income` |
| 持平 | 灰 | `--color-content-semantic-default` | `--color-container-semantic-default` |

- 「買進、支出」一律使用 Buy-in／Expenditure，不使用 Ascend；「賣出、收入」一律使用 Sell-off／Income，不使用 Descend。漲跌色與買賣色目前色值相同，但用途不同，請依意義選用，避免日後調色時出錯。
- 漲跌色與「成功／錯誤」狀態色（Positive／Caution）分開使用，即使顏色相近也不要互相替代。
- 原本的 **Warning（警告）色已移除**，警告情境一律改用 Caution（文字：`--color-content-semantic-caution`；元件：`--color-container-semantic-caution`）。

---

## 5. 圖表色 Chart

- 使用範圍：各式圖表的佔比色（圓餅圖、長條圖等）。
- **Overview**：總覽用色，依 1st～8th 順序使用。
- **各色系（Blue、Teal、Orange、Yellow、Green、Red、Navy、Indigo）**：成組使用，依 1st～6th 的順序疊加。

### Chart / Overview

| Token | Light | Dark | CSS 變數 |
|---|---|---|---|
| overview-1st | sky-blue-400 #4E97FF | sky-blue-400 #4E97FF | `--color-chart-overview-1st` |
| overview-2nd | orange-400 #FF833E | orange-400 #FF833E | `--color-chart-overview-2nd` |
| overview-3rd | teal-500 #68C89E | teal-500 #68C89E | `--color-chart-overview-3rd` |
| overview-4th | yellow-400 #FFD737 | yellow-300 #FFE669 | `--color-chart-overview-4th` |
| overview-5th | green-300 #7DD189 | green-300 #7DD189 | `--color-chart-overview-5th` |
| overview-6th | red-400 #DD4F2C | red-400 #DD4F2C | `--color-chart-overview-6th` |
| overview-7th | navy-200 #8994A5 | navy-100d #BEC6D3 | `--color-chart-overview-7th` |
| overview-8th | indigo-300 #5C7BCA | indigo-300 #5C7BCA | `--color-chart-overview-8th` |

### Chart / Blue

| Token | Light | Dark | CSS 變數 |
|---|---|---|---|
| blue-1st | sky-blue-600 #0044AD | blue-300d #1877FF | `--color-chart-blue-1st` |
| blue-2nd | sky-blue-500 #3773DC | sky-blue-500 #3773DC | `--color-chart-blue-2nd` |
| blue-3rd | sky-blue-400 #4E97FF | sky-blue-400 #4E97FF | `--color-chart-blue-3rd` |
| blue-4th | sky-blue-300 #96C8FA | sky-blue-300 #96C8FA | `--color-chart-blue-4th` |
| blue-5th | sky-blue-200 #CAE4FD | sky-blue-200 #CAE4FD | `--color-chart-blue-5th` |
| blue-6th | navy-500 #041C43 | sky-blue-100 #E5F1FC | `--color-chart-blue-6th` |

### Chart / Teal

| Token | Light | Dark | CSS 變數 |
|---|---|---|---|
| teal-1st | teal-700 #358364 | teal-700 #358364 | `--color-chart-teal-1st` |
| teal-2nd | teal-600 #55A784 | teal-600 #55A784 | `--color-chart-teal-2nd` |
| teal-3rd | teal-500 #68C89E | teal-500 #68C89E | `--color-chart-teal-3rd` |
| teal-4th | teal-300 #9EDEC0 | teal-300 #9EDEC0 | `--color-chart-teal-4th` |
| teal-5th | teal-200 #BCE9D3 | teal-200 #BCE9D3 | `--color-chart-teal-5th` |
| teal-6th | teal-800 #25664D | teal-100 #DDF4E8 | `--color-chart-teal-6th` |

### Chart / Orange

| Token | Light | Dark | CSS 變數 |
|---|---|---|---|
| orange-1st | orange-600 #E24A00 | red-500d #EE2626 | `--color-chart-orange-1st` |
| orange-2nd | orange-500 #FF4400 | orange-500 #FF4400 | `--color-chart-orange-2nd` |
| orange-3rd | orange-400 #FF833E | orange-400 #FF833E | `--color-chart-orange-3rd` |
| orange-4th | orange-300 #FFBB8B | orange-300 #FFBB8B | `--color-chart-orange-4th` |
| orange-5th | orange-100 #FFDEAE | orange-100 #FFDEAE | `--color-chart-orange-5th` |
| orange-6th | orange-700 #C54800 | orange-0 #FEF8F1 | `--color-chart-orange-6th` |

### Chart / Yellow

| Token | Light | Dark | CSS 變數 |
|---|---|---|---|
| yellow-1st | yellow-600 #D59902 | yellow-600 #D59902 | `--color-chart-yellow-1st` |
| yellow-2nd | yellow-500 #FFC505 | yellow-500 #FFC505 | `--color-chart-yellow-2nd` |
| yellow-3rd | yellow-400 #FFD737 | yellow-400 #FFD737 | `--color-chart-yellow-3rd` |
| yellow-4th | yellow-300 #FFE669 | yellow-300 #FFE669 | `--color-chart-yellow-4th` |
| yellow-5th | yellow-200 #FFF29B | yellow-200 #FFF29B | `--color-chart-yellow-5th` |
| yellow-6th | yellow-700 #AA7200 | yellow-100 #FEF5CA | `--color-chart-yellow-6th` |

### Chart / Green

| Token | Light | Dark | CSS 變數 |
|---|---|---|---|
| green-1st | green-600 #00892C | green-600 #00892C | `--color-chart-green-1st` |
| green-2nd | green-500 #29A840 | green-500 #29A840 | `--color-chart-green-2nd` |
| green-3rd | green-400 #5AC26B | green-400 #5AC26B | `--color-chart-green-3rd` |
| green-4th | green-300 #7DD189 | green-300 #7DD189 | `--color-chart-green-4th` |
| green-5th | green-200 #A4E1AC | green-200 #A4E1AC | `--color-chart-green-5th` |
| green-6th | green-700 #09751C | green-100 #D0F0D3 | `--color-chart-green-6th` |

### Chart / Red

| Token | Light | Dark | CSS 變數 |
|---|---|---|---|
| red-1st | red-600 #B01700 | red-600 #B01700 | `--color-chart-red-1st` |
| red-2nd | red-500 #D42300 | red-500 #D42300 | `--color-chart-red-2nd` |
| red-3rd | red-400 #DD4F2C | red-400 #DD4F2C | `--color-chart-red-3rd` |
| red-4th | red-400 #DD4F2C | red-400 #DD4F2C | `--color-chart-red-4th` |
| red-5th | red-200 #FAAE97 | red-200 #FAAE97 | `--color-chart-red-5th` |
| red-6th | red-700 #8D0E00 | red-100 #F6D4C5 | `--color-chart-red-6th` |

### Chart / Navy

| Token | Light | Dark | CSS 變數 |
|---|---|---|---|
| navy-1st | navy-400 #4C5466 | navy-300 #5F6980 | `--color-chart-navy-1st` |
| navy-2nd | navy-300 #5F6980 | navy-200 #8994A5 | `--color-chart-navy-2nd` |
| navy-3rd | navy-200 #8994A5 | navy-100d #BEC6D3 | `--color-chart-navy-3rd` |
| navy-4th | navy-100d #BEC6D3 | navy-100 #D0D6DE | `--color-chart-navy-4th` |
| navy-5th | navy-100 #D0D6DE | navy-0 #E5E8ED | `--color-chart-navy-5th` |
| navy-6th | navy-500 #041C43 | grey-0 #FFFFFF | `--color-chart-navy-6th` |

### Chart / Indigo

| Token | Light | Dark | CSS 變數 |
|---|---|---|---|
| indigo-1st | indigo-500 #2130B1 | indigo-400d #688FF3 | `--color-chart-indigo-1st` |
| indigo-2nd | indigo-400 #3555C8 | sky-blue-400 #4E97FF | `--color-chart-indigo-2nd` |
| indigo-3rd | indigo-300 #5C7BCA | indigo-300 #5C7BCA | `--color-chart-indigo-3rd` |
| indigo-4th | indigo-200 #8CA2DB | indigo-200 #8CA2DB | `--color-chart-indigo-4th` |
| indigo-5th | indigo-100 #CCD9EF | indigo-100 #CCD9EF | `--color-chart-indigo-5th` |
| indigo-6th | indigo-600 #020069 | indigo-0 #E5E9F6 | `--color-chart-indigo-6th` |

---

## 6. Hover 規則

Hover 不另外定義色票，由原色依 HSB 色彩空間的 **Brightness（亮度）** 計算而來，Light／Dark Mode 規則不同：

| 原色亮度 | Light Mode | Dark Mode |
|---|---|---|
| ≤ 32% | +10% | +15% |
| 33%～86% | −10% | +10% |
| ≥ 87% | −5% | −15% |

- 亮度以 Figma 色彩面板顯示的整數值為準（例：#DD4F2C 實際為 86.67%，視為 87%）。
- 只調整亮度，色相與飽和度不變。
- 半透明色同樣只調整亮度，透明度不變。實際看到的顏色會受底下背景影響，請在實際畫面確認效果。

### 6-1. 有提供 Hover 的顏色

只有**可點擊元件**使用的顏色才提供 hover。背景色、分隔線、圖表色、標籤色等不可點擊的顏色沒有 hover。

| 類別 | 語意色 | 用途 | Hover 變數 |
|---|---|---|---|
| 按鈕 | Container / General / Active-Primary | 主要按鈕 | `--color-container-general-active-primary-hover` |
| 按鈕 | Container / General / Active-Secondary | 膠囊型按鈕、次級資訊元件 | `--color-container-general-active-secondary-hover` |
| 按鈕 | Container / General / Active(Corporate) | 官網主要按鈕 | `--color-container-general-active-corporate-hover` |
| 篩選器、Tab | Container / General / Filter Active-Blue | 複合型篩選器、膠囊型 Tab（未選擇） | `--color-container-general-filter-active-blue-hover` |
| 篩選器、Tab | Container / General / Filter Inactive-White | 條件展開篩選器（未選擇） | `--color-container-general-filter-inactive-white-hover` |
| 篩選器、Tab | Container / General / Filter Inactive-Grey | 進階篩選條件（未選擇） | `--color-container-general-filter-inactive-grey-hover` |
| 篩選器、Tab | Container / General / Light Active | 膠囊型 Tab（已選擇） | `--color-container-general-light-active-hover` |
| 篩選器、Tab | Container / General / Light Active-Blue | 卡片展開按鈕、篩選器（已選擇） | `--color-container-general-light-active-blue-hover` |
| 可點擊卡片 | Container / Card / White | 卡片 | `--color-container-card-white-hover` |
| 可點擊卡片 | Container / Card / Blue | 卡片 | `--color-container-card-blue-hover` |
| 可點擊卡片 | Container / Card / Yellow | 卡片 | `--color-container-card-yellow-hover` |
| 可點擊卡片 | Container / Card / Grey | 卡片 | `--color-container-card-grey-hover` |
| 文字按鈕 | Content / General / Active | Text Button、文字型 Tab | `--color-content-general-active-hover` |

- **文字色只有 Text Button 有 hover。** 膠囊型按鈕、篩選器被滑過時只有底色變化，文字維持原色。
- 實際 hover 色值請見 `color-states.css`（Light／Dark 各一組）。
- 新增可點擊元件、需要 hover 色時，由設計負責人確認後加入清單，再重新產生 `color-states.css`（見第 9 節）。

### 6-2. 觸控裝置

手機、平板沒有滑鼠停留的狀態，hover 只在有滑鼠的裝置生效。觸控時的按下狀態（press）不在此規範，依各元件另行定義。

---

## 7. Disabled 規則

Disabled 不套用 hover，也不做計算，統一改用固定的語意色：

| 對象 | 語意色 | CSS 變數 |
|---|---|---|
| 容器（按鈕、輸入框底線等） | Container / General / Disabled | `--color-container-general-disabled` |
| 文字 | Content / General / Disabled | `--color-content-general-disabled` |

---

## 8. 使用情境 Do & Don't

- Do：元件一律使用語意色（`--color-surface-*`、`--color-content-*`、`--color-container-*`、`--color-chart-*`）。
- Do：hover 使用 `color-states.css` 提供的 `-hover` 變數。
- Don't：不要在元件中直接使用原始色票（例如 `--color-sky-blue-600`）或寫死色碼。
- Don't：不要自行計算 hover 色，或替清單以外的顏色加 hover。
- Don't：不要用成功／錯誤狀態色表示漲跌，反之亦然。

---

## 9. 開發對應

### 9-1. 引入檔案

| 檔案 | 內容 |
|---|---|
| `colors.css` | 原始色票、語意色、圖表色（Light／Dark） |
| `color-states.css` | Hover 色（自動產生，請勿手動修改） |
| `color-state-utils.ts` | Hover 計算規則 |
| `generate-states.ts` | 產生 `color-states.css` 的程式 |

前端需同時引入 `colors.css` 與 `color-states.css`。

### 9-2. Dark Mode

在根節點加上 `data-theme="dark"`，所有語意色與 hover 色會自動切換：

```html
<html data-theme="dark">
```

### 9-3. Hover 寫法

hover 一律包在 `@media (hover: hover)` 裡，避免手機點擊後 hover 色卡住：

```css
.btn-primary {
  background: var(--color-container-general-active-primary);
}
@media (hover: hover) {
  .btn-primary:hover {
    background: var(--color-container-general-active-primary-hover);
  }
}

.btn-primary:disabled {
  background: var(--color-container-general-disabled);
  color: var(--color-content-general-disabled);
}
```

### 9-4. 更新 Hover 色

`colors.css` 更新，或 hover 清單有增減時：

1. 若要新增 hover 顏色，將 token 名稱加入 `generate-states.ts` 的 `HOVER_TOKENS` 清單。
2. 在 Color 資料夾執行（需 Node 22.6 以上）：

```bash
node --experimental-strip-types generate-states.ts
```

最後同步：2026-12-24
