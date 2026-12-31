# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## 教材の自動生成（Gemini API）

公開サイトの利用・ビルドには Gemini API キーは不要です。キーはローカルの教材自動生成ツールでのみ使用します。

1. Google AI Studio で自分の新しい API キーを発行します。公開済みの古いキーは失効させてください。
2. リポジトリ直下の `.env.example` を `.env` にコピーします。
3. ローカルの `.env` の `GEMINI_API_KEY` に自分のキーを設定します。GitHub やチャットには貼り付けないでください。
4. `npm ci` を実行し、`node tools/auto_generate.js` で教材を生成します。

`.env`、`.env.*` は Git の管理対象外です。Vite の `VITE_*` 環境変数や `public/` には API キーを保存しないでください。

`npm run check:secrets` で Git 管理対象ファイルのGoogle APIキー／環境ファイルを確認できます。ビルド後も公開ファイルを確認し、異常がある場合はデプロイを停止します。このチェックは既知のGoogle APIキー形式に対する追加対策であり、あらゆる種類の秘密情報を検出するものではありません。
