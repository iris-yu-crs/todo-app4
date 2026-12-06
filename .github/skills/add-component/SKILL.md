---
name: add-component
description: 建立一個新的 React 元件，包含元件檔、樣式與測試。當使用者要求新增元件或 UI 時使用。
---
# 新增元件流程
1. 建立 `src/components/<Name>/` 資料夾
2. 建立 `<Name>.tsx`，Props 以 type 定義
3. 建立 `<Name>.module.css`
4. 建立 `<Name>.test.tsx`，至少測試渲染與一個互動
5. 若有狀態邏輯，抽到 `src/hooks/use<Name>.ts`
