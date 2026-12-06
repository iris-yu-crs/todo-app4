---
applyTo: "src/**/*.module.css"
---
- 顏色、間距一律使用 `src/styles/tokens.css` 中的 CSS 變數，禁止寫死色碼（如 #333）
- 尺寸使用 rem，不使用 px（border 除外）
- 採用 mobile-first，用 `min-width` 寫 media query
- 不使用 `!important`
