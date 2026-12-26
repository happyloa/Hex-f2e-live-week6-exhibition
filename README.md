# EXHIBINECTION 策展與售票

六角學院切版直播班第六週作業。依 Adobe XD 設計稿製作的展覽售票網站，支援桌機與手機，可以瀏覽展覽、選擇票種與張數，並走完示範購票流程。

[線上展示](https://hex-f2e-live-week6-exhibition.piafyoyo06.workers.dev/) · [Adobe XD 設計稿](https://xd.adobe.com/view/057f9d4e-6781-43fe-9aea-9f73f67dd2fd-502c/grid/) · [課程素材](https://github.com/hexschool/webLayoutTraining1st/tree/master/exhibition-week6) · [UI Kit](https://hex-f2e-live-week6-exhibition.piafyoyo06.workers.dev/ui-kit)

## 功能特色

- 依九種分類瀏覽展覽，分類會寫進網址，可以直接分享或用上一頁返回。
- 在展覽詳情選擇張數與學生、全票、愛心票，金額會立即更新。
- 購物車從右側滑出，可調整張數、移除票券並查看小計，重新整理後內容仍會保留。
- 依序確認訂單、填寫訂購資訊與付款，優惠碼 `TG87526` 可折抵 NT$50，付款頁可按「填入示範卡」。
- 完成訂購後取得展覽憑證代碼，輸入代碼即可進入線上展間。
- 收藏喜歡的展覽，並在「我的收藏」集中查看或移除。
- 推薦展覽可以拖曳、滑動，或用分頁圓點與方向鍵切換。手機首頁與列表頁依設計稿直向排列。

## 使用技術

| 項目 | 使用 |
| --- | --- |
| 框架 | Nuxt 4、Vue 3，建置時產生靜態頁面 |
| 樣式 | Tailwind CSS 4 |
| 語言 | TypeScript 6 |
| 部署 | Cloudflare Workers，以 Wrangler 4 預覽和部署 |
| 輪播 | Swiper 14，用於推薦展覽 |
| 字型 | 以 Fontsource 5 自行提供 Roboto 和 Noto Sans TC，`subset-font` 產生站內用字的子集 |

## 頁面與流程

| 路徑 | 內容 |
| --- | --- |
| `/` | 主視覺、分類、熱門特展、直播回顧、推薦展覽與電子報 |
| `/exhibitions` | 展覽列表，以 `?category=` 篩選分類 |
| `/exhibitions/[id]` | 展覽介紹、選票、收藏、分享與推薦展覽 |
| 購物車抽屜 | 從頁首的票券圖示開啟，按下「購買票券」後也會開啟 |
| `/checkout/cart` | 第一步，確認訂單 |
| `/checkout/details` | 第二步，填寫訂購資訊與優惠碼 |
| `/checkout/payment` | 第三步，填寫付款資訊 |
| `/checkout/complete` | 第四步，顯示展覽憑證代碼與訂單總額 |
| `/visit/[id]` | 線上展間，驗證代碼後顯示展覽內容（設計稿外補做） |
| `/recap` | 直播文字回顧（設計稿外補做） |
| `/favorites` | 我的收藏（設計稿外補做） |
| `/account` | 示範帳戶，可修改顯示名稱或登出（設計稿外補做） |
| `/account/sign-in`、`/account/sign-up` | 登入與註冊（設計稿外補做） |
| `/ui-kit` | UI Kit，列出色票、字型、圖示與共用元件（設計稿外補做） |
| 其他網址 | 404 頁面（設計稿外補做） |

空購物車、沒有訂單等狀態也是設計稿外補做。

## 本機開發

Node.js 版本寫在 `.node-version`，可用範圍見 `package.json` 的 `engines`。

```sh
npm ci
npm run dev
```

開發伺服器預設在 `http://localhost:3000`。

| 指令 | 用途 |
| --- | --- |
| `npm run dev` | 啟動開發伺服器 |
| `npm run check` | 檢查 TypeScript 型別 |
| `npm run build` | 產生靜態網站到 `.output/public` |
| `npm run verify` | 依序執行 `check` 和 `build` |
| `npm run preview` | 用 Wrangler 預覽建置結果，網址與 404 的處理和正式環境相同，需先建置 |
| `npm run fonts:subset -- <字型檔>` | 站內文案出現新的字時重新產生字型子集，做法見[素材對照](docs/assets.md) |
| `npm run deploy` | 將建置結果部署到 Cloudflare Workers |

## 專案結構

| 路徑 | 內容 |
| --- | --- |
| `app/pages/` | 各路由頁面 |
| `app/error.vue` | 404 與錯誤頁面 |
| `app/components/` | 頁首、頁尾、購物車抽屜、推薦輪播等共用元件 |
| `app/composables/` | 購物車、訂單、收藏與示範帳戶的狀態 |
| `app/utils/` | 表單出錯時的焦點與捲動處理 |
| `app/data/` | 展覽、分類、票種、圖片與圖示資料 |
| `app/assets/` | Tailwind 入口樣式與字型子集 |
| `public/images/` | WebP 圖片 |
| `docs/` | 設計、素材與效能說明 |

## 設計與實作說明

顏色、字型、間距和斷點定義在 `app/assets/css/main.css` 的 `@theme`，共用元件的用法見[設計系統](docs/design-system.md)。圖片來源與授權見[素材對照](docs/assets.md)，載入速度的調整見[效能檢測](docs/performance.md)。

### 與設計稿的差異

- 推薦展覽顯示各自的名稱。設計稿重複使用同一個名稱佔位。
- 購物車加上關閉按鈕，手機展覽列表加上分類選單按鈕，設計稿沒有標示這兩個操作。
- 展覽詳情增加複製連結，頁尾增加「我的收藏」。
- 直播回顧以圖文呈現，課程素材沒有影片。

完整清單見[設計實作對照](docs/design-notes.md)。

### 示範資料的限制

- 沒有後端。登入、訂閱和付款都在瀏覽器內處理，不會扣款或寄信。
- 購物車、收藏和最近一筆訂單保存在 `localStorage`，示範帳戶的名稱只保留在目前分頁。
- 訂購人與信用卡資料只用來檢查格式，不會儲存，重新整理或完成訂單後就會清除。付款只接受頁面提供的示範卡。
- 展覽憑證代碼由瀏覽器產生，只能在下單的瀏覽器使用。設計稿以外的展覽內容為示範文案。

### 套件版本

- TypeScript 停在 6。型別檢查使用的 `vue-tsc` 還不能搭配 TypeScript 7 執行。
- Fontsource 停在 5。第 6 版尚未對照設計稿確認字寬與換行。
- `package.json` 的 `overrides` 將 Nitro 間接使用的 `minimatch` 與 `tar` 換成已修補漏洞的版本。移除前請先確認 `npm audit` 沒有回報漏洞。

## 部署

GitHub Actions 會在推送到 `main`，或開啟以 `main` 為目標的 Pull Request 時執行 `npm run verify`。推送到 `main` 後，Cloudflare Workers Builds 會以 `npm run verify` 建置，再以 `npm run deploy` 部署 `wrangler.jsonc` 指定的 `.output/public`。

有部署權限時，也可以在本機登入 Cloudflare 後，先執行 `npm run verify` 再執行 `npm run deploy`。
