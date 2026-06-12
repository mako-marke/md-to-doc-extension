# Markdown to Google Doc

MarkdownをGoogle Docsへきれいに貼り付けるためのChrome拡張機能です。Markdownをローカル同梱の `markdown-it.min.js` でHTMLへ変換し、リッチテキストHTMLをクリップボードへコピーします。外部通信やGoogle Docs APIは使いません。

## 特徴

- Manifest V3
- `permissions: []` で追加権限なし
- CDN不使用、`markdown-it.min.js` をローカル同梱
- データ保存は `localStorage` のみ
- Google Docsへ貼り付けやすいリッチテキストHTMLをコピー
- パステル調のやわらかいポップアップUI

## ファイル構成

- `manifest.json`
- `popup.html`
- `popup.css`
- `popup.js`
- `markdown-it.min.js`
- `icons/icon16.png`
- `icons/icon48.png`
- `icons/icon128.png`
- `icons/icon.svg`

## 使い方

1. Chromeで `chrome://extensions/` を開く
2. 右上の「デベロッパーモード」をオンにする
3. 「パッケージ化されていない拡張機能を読み込む」を押す
4. このフォルダを選択する
5. ツールバーの青い `M` アイコンからポップアップを開く
6. Markdownを入力または貼り付ける
7. 「変換してコピー」を押す
8. Google Docsへ貼り付ける

## ZIP配布手順

1. このプロジェクトフォルダを開く
2. 以下のようにZIP化する

```bash
zip -r markdown-to-google-doc.zip manifest.json popup.html popup.css popup.js markdown-it.min.js icons README.md
```

3. 配布先ではZIPを展開してから、上記のインストール手順で読み込みます

## 動作概要

- 入力したMarkdownは `markdown-it` でHTMLへ変換されます
- `text/html` と `text/plain` を同時にクリップボードへ書き込みます
- Google Docsへ貼り付けると、見出し、太字、箇条書き、引用、コードなどが反映されます

## 注意

- クリップボード書き込みはユーザー操作のクリックから実行されます
- Google Docs側の貼り付け結果はDocsの仕様変更により見え方が変わる場合があります