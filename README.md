# My-portfolio

自己紹介用のポートフォリオサイト（日本茶サロン「茶寮 翠葉」のデモサイト）

React + Vite + Tailwind CSS で作っています。

## 動かし方

[Node.js](https://nodejs.org/)（22.12 以上）を入れてから、このフォルダで実行します。

```bash
npm install     # 最初の1回だけ
npm run dev     # 表示されたURL（http://localhost:5173）をブラウザで開く
```

公開用のファイルを作るときは `npm run build` を実行します。`dist/` に出力されます。

## ファイル構成

- `src/App.jsx` … ページの内容（文章・メニュー・写真のURL）
- `src/index.css` … フォントなど全体の見た目
- `index.html` … ページのタイトルと説明文
