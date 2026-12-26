# 設計系統

EXHIBINECTION 使用 Tailwind CSS 4。全站的設計 token 和共用樣式集中在 [Tailwind 入口](../app/assets/css/main.css)。Nuxt 透過 `@tailwindcss/vite` 編譯頁面與 Vue 元件中的 utilities。色票、字級與元件的實際樣式可在 [UI Kit](https://hex-f2e-live-week6-exhibition.piafyoyo06.workers.dev/ui-kit) 頁面查看。

## 設計 token

| 用途 | Tailwind utilities／variant | 規格 |
| --- | --- | --- |
| 品牌色 | `text-brand`、`bg-brand`、`border-brand` | 酒紅 `#630834`，用在品牌文字、外框與反白 |
| 主要操作 | `bg-accent`、`hover:bg-accent-hover` | 桃紅 `#E31277`，Hover 用 `#B90654` |
| 文字 | `text-ink`、`text-muted` | 黑色內文 `#000000`，次要資訊 `#707070` |
| 表面與分隔 | `bg-surface`、`border-line`、`border-divider` | 淺灰區塊 `#EFEFEF`、欄位邊框 `#CED4DA`、分隔線 `#707070` |
| 字型 | `font-sans`、`font-roboto`、`font-logo` | 標題、按鈕、選單和欄位用 Noto Sans TC，展覽說明、日期、價格和數字用 Roboto，兩者皆在本站託管。站名用系統的 Arial |
| 內容寬度 | `max-w-site`、`shell` | 內容上限 1110 px，左右留白手機 15 px，平板以上 24 px |
| 控制尺寸 | `min-h-control`、`min-h-field-control` | 按鈕與圖示 44 px，表單欄位 38 px |
| 頁首高度 | `h-header`、`h-header-desktop` | 手機 60 px，平板以上 80 px，購物車抽屜接在頁首下方 |
| 欄位縮排 | `ml-grid-column` | 12 欄格線（間距 30 px）的一欄加一個間距，用於主視覺文字與推薦輪播 |
| 響應式 | `md:`、`wide:`、`desktop:` | 768 px、900 px、1050 px，依序用於平板配置、雙欄內容與較寬版面 |
| 矮視窗 | `short:` | 高度不到 480 px 時套用，購物車抽屜改為整片捲動 |

請使用行動版優先的 utilities。共用顏色、字型與響應式斷點定義在 `@theme`，單一版面的精準尺寸可留在元件內，例如 `aspect-[445/285]` 用於展覽列表圖片。

## 共用元件與狀態

- 行高 24 px 的 Noto Sans TC 與 Roboto 基線相差 2 px。設計稿依文字種類分別指定字型，請依上表套用，避免整段文字上下偏移。
- `shell` 控制內容寬度與頁邊距。`section-heading` 定義區段標題，`support-page` 提供帳戶、收藏和線上展間的頁面留白，寬度預設 540 px，與完成訂購頁相同，收藏清單加上 `max-w-site` 使用全站內容寬度。`support-panel` 是頁內的外框區塊，`support-actions` 排列按鈕與連結。頁面內容不足一個視窗高時，頁尾會貼齊視窗底部。
- 主要操作使用 `button`，次要操作加上 `button--outline`，深色背景可用 `button--light`，首頁特展卡片的購票按鈕用 `button--brand`。圖示按鈕使用 `icon-button` 並提供可讀名稱。
- 表單使用 `field`。欄位驗證透過 `aria-invalid` 著色，`form-error` 提供錯誤文字樣式。欄位出錯時以 `aria-describedby` 指向錯誤文字，並呼叫 `focusInvalidField` 將焦點移到該欄位、捲動到頁首下方。`plain-link` 統一內文連結的顏色與底線。
- 全站使用 `focus-visible` 外框，版面狀態使用 `aria-*`、`data-*`、`peer-*` 對應 utilities。共用設定遵循作業系統的減少動態效果。
- 主頁與橫向分類使用 `scrollbar-branded`，深色購物抽屜使用 `scrollbar-cart`。選取文字為酒紅底白字，高對比模式採用系統捲軸及反白色。

## 動態效果

- 在首屏以下的展覽卡片與內容區塊加上 `v-reveal`。網址錨點指向的元素請放在 `v-reveal` 區塊外，避免上移的距離讓捲動位置偏差。區塊接近視窗時淡入並輕微上移，每個區塊進場一次。首屏與取得鍵盤焦點的內容立即顯示。
- 購物車抽屜使用 Vue Transition 和 Tailwind utilities 從右側滑入、滑出，並由原生對話框管理焦點與 Escape。開啟時請使用 `openCart`，關閉後焦點才會在各瀏覽器回到原本的按鈕。作業系統開啟減少動態效果時，直接切換顯示狀態。
- 切換頁面時，主要內容以 0.3 秒淡入，對應原型連線的 Dissolve，期間仍可點擊。手機分類選單使用原生 popover，展開時淡入並下移，視窗放寬到平板寬度時自動收合。減少動態效果的設定會直接切換。
