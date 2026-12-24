# 每日早課

每天早上唸誦用的網頁 app，可加到手機主畫面、離線使用。

- 內容都在 `index.html`：經文在 `PAGES`、`SUTRAS`，正向文在 `AFFIRM`
- 改內容後，`sw.js` 裡的版本代號 `V` 也要一起換，手機才會更新
- 使用者填的名字和自己新增的正向文只存在各自的手機，不會上傳

農曆與宜忌以 lunar-javascript 1.7.9（MIT，授權全文在 lunar.js 開頭）計算。

天使英文名字的發音以 Kokoro 語音模型（Apache 2.0）產生。

字型：霞鶩文楷 TC、Noto Serif TC，皆採 SIL Open Font License 1.1 授權。
