<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:cap-mastery-guide -->

## 會考通（CAP Mastery）專案開發指南

- **架構概要**：Next.js 16（App Router、靜態匯出 `output: "export"`）＋ TypeScript ＋ Tailwind CSS，push 到 `main` 由 GitHub Actions 自動部署至 `https://klkuo.github.io/edu/`（`basePath: /edu`）。
- **核心資料規模**：
  - 99/99 一對一 108 課綱章節與獨立學習室（`src/data/syllabus-*.ts`、`src/data/curriculum-*.ts`）。
  - 856 題 112～115 年會考真題（`public/data/cap-*.json`）與對應 WebP 原卷題圖（`public/cap-imgs/*.webp`）。
  - 5,000 字英文單字庫（`public/data/vocab-*.json`）、36 組黃金口訣（`src/data/mnemonics.ts`）、21 題男女分聲英聽與 6 題數學非選／6 題寫作。
- **重要開發慣例**：
  - 一律使用繁體中文與台灣會考術語（會考、108 課綱、精熟／基礎／待加強）。
  - `next.config.ts` 必須保留 `turbopack.rules["*.css"]`（`@tailwindcss/turbopack`），否則靜態建置不會編譯 Tailwind CSS。
  - `src/components/StudyDiagram.tsx` 不放通用底圖；只有具備專屬圖解的單元才渲染 SVG。
  - Gemini API Key 必須放在 `x-goog-api-key` HTTP Header（禁止放在 URL query string）；圖片上傳與備份匯入必須經過 `src/lib/imageUpload.ts` 驗證與壓縮。
  - `supabase/schema.sql` 必須維持所有資料表啟用 RLS（Row Level Security）。
- **Commit 前必跑驗證指令**：
  ```bash
  npm test && npm run lint && npx tsc --noEmit && GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/edu npm run build
  ```

<!-- END:cap-mastery-guide -->
