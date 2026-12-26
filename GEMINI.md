# rukotalk-docs（RukoTalk 公式ドキュメント）プロジェクト固有ルール

## 1. 概要・適用スコープ
- **概要**: `RukoTalk` および `RukoTalkLite` の公式ユーザーガイド サイト（VitePress / Node.js / Markdown）。
- **共通ルール特例**: C# / .NET / MSBuild 向けのビルド・800 行分割ルールは適用対象外とする（文字コード **BOM なし UTF-8** および日本語表記スタイルは維持。改行コードは **LF 可**）。

## 2. 編集・検証・公開運用
- **仕様整合**: 機能説明・画面構成・エディション差分（本家 vs Lite）・バージョン表記は、`../RukoTalk` および `../RukoTalkLite` の現行実装と完全に一致させる。
- **ビルド検証**: ドキュメントや VitePress 設定（`docs/.vitepress/`）を編集した際は、`npm run docs:build` を実行してデッドリンクやビルドエラーがないことを確認する。
- **デプロイ制限**: `main` ブランチへのプッシュは GitHub Actions（`.github/workflows/deploy.yml`）による公開デプロイを発火するため、ユーザーの明示指示なく `git commit` / `git push` を行わない。
