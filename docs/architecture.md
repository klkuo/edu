# 會考通（CAP Mastery）系統架構與產品規劃

## 1. 產品定位
專為台灣國中生設計的**國七～國九全科融會貫通學習平台**，以**國中教育會考（CAP）**為最終目標。
初期採**封閉使用（全功能開放）**模式，架構上預留未來轉商用（權限分級、訂閱／衝刺包、家長 LINE 週報）的完整擴充性。

## 2. 三層式「融會貫通」學習模型
1. **分冊分段精讀層（國七上 7A ～ 國九下 9B）**
   - 依 108 課綱切分六大科目（國文、英語、數學、社會、自然、寫作測驗）→ 冊次 → 單元 → 原子知識點。
   - 每個知識點提供觀念精要、核心公式／重點、常見迷思陷阱與隨堂檢核。
2. **知識關聯與主動輸出層（融會貫通核心）**
   - **前置觀念溯源（Prerequisite）**：九年級卡關時，一鍵追回七、八年級基礎概念。
   - **延伸與跨科串聯（Extension / Cross-subject）**：對應 108 課綱跨冊、跨科素養題趨勢。
   - **AI 蘇格拉底家教 ＋ 費曼檢核**：引導式問答與「用自己的話教會 AI」。
3. **會考實戰與衝刺導航層**
   - 歷屆／仿真全科題庫（含英聽語音模擬、計時、答題卡）、即時 `A++ ~ C` 等級與各就學區落點換算。
   - AI 會考寫作測驗（1～6 級分評分規準）與數學非選批改。
   - 智慧錯題本（自動收錄＋手動／拍照新增紙本錯題＋艾賓浩斯間隔重複 SRS 排程）。

## 3. 技術架構（Web-first → App）
- **前端**：Next.js (App Router) + TypeScript + Tailwind CSS + Lucide Icons
- **靜態部署（封閉初期）**：GitHub Pages (`output: 'export'`) + GitHub Actions 自動部署，資料先存於瀏覽器 `localStorage`（支援 JSON 匯出／匯入跨裝置同步），AI 功能支援使用者自帶 Gemini API Key（BYOK），未設定時自動切換為內建智慧引導模式。
- **雲端擴充（後續階段）**：Supabase（PostgreSQL + Auth + Storage），資料表結構見 [`supabase/schema.sql`](../supabase/schema.sql)。
- **App 化路線**：PWA（iPad / 手機主畫面全螢幕）→ Capacitor 封裝或 Expo 共用 API。

## 4. 預留轉商用擴充點
- `users.role`（`student` / `parent` / `teacher` / `admin`）
- `users.plan_tier`（封閉期預設 `beta_full`，未來可切分 `free` / `pro_monthly` / `cap_sprint_pass`）
- 支援未來串接 LINE Messaging API 發送家長學習週報與台灣金流（藍新／綠界）。
