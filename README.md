# Todo App

使用 React、TypeScript 與 Vite 建立的待辦事項管理 App。

## 功能

- 新增待辦事項
- 勾選或取消勾選，切換完成狀態
- 依全部、未完成或已完成篩選待辦事項
- 顯示目前篩選結果數量與未完成項目數量
- 刪除前先確認

目前待辦資料只保存在頁面執行期間；重新整理後，資料會重置。

## 開始使用

需要先安裝 Node.js，接著在專案根目錄執行：

```bash
npm install
npm run dev
```

Vite 啟動後，依終端機顯示的網址在瀏覽器開啟 App。

## 其他指令

```bash
npm test       # 執行測試
npm run lint   # 檢查程式碼
npm run build  # 執行 TypeScript 檢查並建立正式版
npm run preview # 預覽正式版建置結果
```

## 專案結構

- `src/components/`：待辦清單、表單、篩選器、彈出視窗與 App 元件
- `src/hooks/`：待辦事項與刪除確認的狀態邏輯
- `src/types/`：待辦事項與篩選器的 TypeScript 型別
- `src/styles/`：共用樣式 token
