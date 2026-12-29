# Campus Life — 朝陽科技大學校園生活助手

專為大學生設計的手機優先 PWA 校園生活整合平台，整合朝陽科技大學週課表排程、作業追蹤、考試倒數、校園資訊與快捷校務入口。

線上版：https://cyut.6zy.org

## 功能

- **校園儀表板**：一眼看今天的課程、待交作業與即將到來的考試
- **朝陽週課表**：週課表檢視與課程新增／編輯／刪除，支援批次匯入
- **待辦作業與考試**：作業追蹤、考試倒數、完成狀態切換，支援批次匯入
- **美食優惠與特約**：校園周邊特約商家與優惠資訊
- **AI 輔助**：作業解題輔助與考試重點整理（伺服器端 Gemini API）
- **通知中心**：依作業截止與考試時間定時檢查並提醒
- **PWA**：可安裝到手機主畫面，支援離線指示與深色模式
- **資料匯入／匯出**：個人資料可匯出 JSON 備份、再匯入還原

## 技術棧

- React 19 + TypeScript + Vite
- Tailwind CSS 4
- Express（`server.ts`，同時提供前端與 AI API）
- vite-plugin-pwa、Motion、Lucide React
- Google Gemini API（`@google/genai`，僅在伺服器端呼叫）

## 本機開發

需求：Node.js（或 Bun，repo 內附 `bun.lock`）

```bash
# 安裝相依套件
npm install

# 設定環境變數（複製範本後填入自己的金鑰）
cp .env.example .env

# 啟動開發伺服器（Express + Vite）
npm run dev
```

環境變數（見 `.env.example`）：

| 變數 | 說明 |
| --- | --- |
| `GEMINI_API_KEY` | Google Gemini API 金鑰，僅伺服器端使用，請勿提交到 repo |
| `APP_URL` | 部署後的網站 URL，用於自參照連結與 API 端點 |

## 常用指令

| 指令 | 說明 |
| --- | --- |
| `npm run dev` | 啟動開發伺服器（`tsx server.ts`） |
| `npm run build` | 建置前端（`vite build`） |
| `npm run preview` | 預覽建置結果 |
| `npm run start` | 以正式模式啟動伺服器 |
| `npm run lint` | TypeScript 型別檢查（`tsc --noEmit`） |

## 專案結構

```
├── index.html          # 入口頁（PWA meta、字型）
├── server.ts           # Express 伺服器與 AI API
├── metadata.json       # 應用程式名稱與描述
├── public/             # 靜態資源（圖示等）
└── src/
    ├── App.tsx         # 主畫面與分頁切換
    ├── components/     # UI 元件（含 tabs/ 四個分頁）
    ├── hooks/          # useCampusData 等狀態管理
    ├── services/       # 通知等服務
    ├── constants/      # 常數與預設資料
    ├── utils/          # 工具函式
    └── types.ts        # 型別定義
```
