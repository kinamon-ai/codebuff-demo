# Codebuff デモプロジェクト

Codebuff (freebuff) の全機能をテストするためのサンプルプロジェクトです。

## 🚀 クイックスタート

```bash
# サーバー起動
npx serve .

# テスト実行
npm test
```

## 📁 プロジェクト構成

```
codebuff-demo/
├── index.html          # メイン画面 (Todo・電卓・挨拶・データ)
├── style.css           # スタイルシート
├── app.js              # メインロジック
├── src/
│   ├── calculator.js   # 電卓モジュール
│   ├── greeting.js     # 多言語挨拶モジュール
│   └── data-fetcher.js # 模擬データフェッチャー
├── tests/
│   └── test-calculator.js  # ユニットテスト
└── package.json
```

## 🧪 機能一覧

- ✅ **Todo リスト** - タスク追加・完了・削除
- 🔢 **電卓** - 四則演算・小数点
- 👋 **多言語挨拶** - 7ヶ国語対応
- 📊 **模擬データ** - ユーザー・投稿・商品データ

## 🔧 Codebuff で試せる操作

| カテゴリ | 操作例 |
|---------|--------|
| ファイル読み取り | `codebuff-demo/README.md` を読む |
| コード検索 | `calculator` を検索 |
| コード編集 | `calculator.js` の関数を修正 |
| 新規ファイル作成 | 新しいモジュールを追加 |
| テスト実行 | `npm test` を実行 |
| コードレビュー | 修正内容をレビュー |
| ブラウザ確認 | ローカルサーバーを開く |
| リファクタリング | 関数名を変更・参照を更新 |
