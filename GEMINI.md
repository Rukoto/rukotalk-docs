# rukotalk-docs（RukoTalk 公式ドキュメント）プロジェクト固有ルール

## 1. 共通ルール特例（VitePress / Node.js / Markdown）
- **文字コード・改行・行数**: 全テキストは **BOM なし UTF-8 + LF (`\n`) 統一** とし、C# 向けの CRLF 強制および 800 行上限ルールは適用対象外とする。

## 2. 編集・検証・公開制限
- **仕様整合とビルド検証**: 機能説明・画面構成・エディション差分（本家 vs Lite）・バージョン表記は `../RukoTalk` および `../RukoTalkLite` の現行実装と一致させ、編集後は `npm run docs:build` でデッドリンク・ビルドエラーがないことを確認する。
- **デプロイ制限**: `main` ブランチへのプッシュは GitHub Pages 公開デプロイ（`.github/workflows/deploy.yml`）を発火するため、明示指示なく `git commit` / `git push` を行わない。
