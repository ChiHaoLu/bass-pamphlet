# Bass Pamphlet

<https://chihaolu.github.io/bass-pamphlet/>

個人 bass 練習筆記，用 [Fumadocs](https://fumadocs.dev)（Next.js 靜態輸出）建置。

## 開發

需要 Node.js 22 以上與 pnpm。

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # 靜態網站輸出到 out/
pnpm start    # 預覽 out/
```

## 部署

推到 `main` 後，GitHub Actions 會自動 build 並發布到 GitHub Pages（`.github/workflows/deploy.yml`）。

## 內容

筆記都在 `content/docs`，側邊欄順序由各資料夾的 `meta.json` 決定。

| 資料夾 | 內容 |
| --- | --- |
| `roadmap` | 學習路線：初學、初階、中階、高階 |
| `theory` | 必練樂理、降二代五 |
| `jpop` | J-Pop 編曲手法、和弦進行與轉調 |
| `songs` | 依曲風整理的曲目 |
| `players` | 值得研究的樂手 |
| `resources` | 頻道、播放清單、licks、教學與演奏影片 |
| `gear` | 琴的型號縮寫 |
