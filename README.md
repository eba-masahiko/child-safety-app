# 子ども安全支援アシスタント（スタータ）

これは「低コスト運用を想定した」PWAベースのスタータ実装です。
- React（UMD） + Tailwind CDN を使った軽量フロント
- 多言語（i18n）対応（日本語/英語の雛形）
- 音声入出力（Web Speech API）
- AI分類：rinna API（スタブ） + ローカルフォールバック（キーワード判定）
- 匿名利用（デフォルト）・ユーザ側の保存ポリシー選択
- OSS（MIT）

## 使い方（試作をローカルで試す）
1. このフォルダを解凍し、`index.html` をブラウザで開いてください。
2. 簡易PWAなので、モバイルでホーム画面に追加できます。
3. `config/local_settings.json` を編集すれば、相談先マッピングや言語をカスタマイズできます。

## 開発・実運用の注意
- 現在の「rinna API」接続は雛形（fetch）で、実運用では API キーや契約内容を確認してください。
- 本プロジェクトは「案内・補助」を目的としたツールです。自動通報は行いません。
- 公的機関での導入前に、法令・自治体ルール（児童福祉法、個人情報保護等）を確認してください。

## ディレクトリ
- index.html : メイン（React UMD, Babel in-browser）
- js/app.jsx : アプリ本体（JSX）
- js/i18n.js : 多言語データ読み込み
- config/local_settings.json : カスタマイズ用設定
- locales/ja.json, locales/en.json : 翻訳データ
- manifest.json, service-worker.js : PWA 用
- LICENSE : MIT ライセンス
