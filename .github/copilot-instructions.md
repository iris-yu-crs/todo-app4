# 專案說明
待辦事項 App，使用 React + TypeScript + Vite。

## 架構
- `src/components/`：UI 元件，一個元件一個資料夾
- `src/hooks/`：自訂 hooks，狀態邏輯放這裡
- `src/types/`：typescript 型別都放這裡
- 元件只負責顯示，邏輯交給 hook

## 慣例
- 使用 function component 與 hooks
- Props 用 `type` 定義，禁止 `any`
- 樣式使用 CSS Modules（`*.module.css`）
- 不引入額外 UI 套件或狀態管理套件

## 指令
- 開發：`npm run dev`
