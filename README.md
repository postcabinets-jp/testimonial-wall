<p align="center"><img src="docs/cover.png" alt="Testimonial Wall: Collect customer testimonials, approve them, and embed them on your site." width="100%"></p>

# Testimonial Wall

**Collect customer testimonials, approve them, and embed them on your site.** Open-source, self-hosted alternative to Senja / Testimonial.to.

お客様の声を集め、承認した物をサイトに載せるアプリです。Senja・Testimonial.toの代わりに、自分の環境で動かせるオープンソースです。

[![CI](https://github.com/postcabinets-jp/testimonial-wall/actions/workflows/ci.yml/badge.svg)](https://github.com/postcabinets-jp/testimonial-wall/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-111111)](LICENSE)
![TypeScript](https://img.shields.io/badge/TypeScript-111111?logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-111111?logo=nextdotjs&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-111111?logo=supabase&logoColor=white)

[English](#english) · [日本語](#日本語)

## English

> **Early stage.** This app has not had a security review. Try it, fork it, and build on it, but don't store real customer data in it yet.

### What it does

- **Collection form** — customers submit a rating and text from a public link without an account
- **Moderation** — approve, reject, feature or delete each testimonial, and filter by status
- **Wall of Love** — a public page with grid, carousel or list layouts
- **Embed** — add the wall to your site with a script tag or an iframe
- **Projects** — manage several products from one account
- **Display settings** — choose the layout and theme for each project

### Not built yet

- **Widget auto-resize** — the script listens for a height message the wall page never sends
- **Tags** — a server action exists, but no screen edits tags
- **Video testimonials** — not implemented

### Run it locally

You need Node.js 22 and a [Supabase](https://supabase.com) project.

1. Clone and install.

   ```bash
   git clone https://github.com/postcabinets-jp/testimonial-wall.git
   cd testimonial-wall
   npm install
   ```

2. Run the migration in the Supabase SQL editor.

   - `supabase/migrations/001_initial_schema.sql`

3. Create `.env.local`.

   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

   # optional / 任意
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. Start the app and open http://localhost:3000.

   ```bash
   npm run dev
   ```

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fpostcabinets-jp%2Ftestimonial-wall&env=NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_ANON_KEY&project-name=testimonial-wall)

### Stack and tests

Next.js 16 · React 19 · TypeScript 5 · Supabase · Tailwind CSS 4 · shadcn/ui · Zod 4 · Vitest 4

`npm test` runs unit tests for input validation. There are no end-to-end tests yet.

## 日本語

> **開発の初期段階です。** セキュリティの専門的な確認は受けていません。試用や改造は自由ですが、実際の顧客データはまだ入れないでください。

### できること

- **収集フォーム**: 公開URLからログインなしで星と感想を投稿
- **承認管理**: 承認、却下、注目、削除と状態での絞り込み
- **公開の一覧ページ**: グリッド、カルーセル、リストの3配置
- **埋め込み**: scriptタグかiframeで自分のサイトに載せる
- **複数プロジェクト**: 1つのアカウントで製品ごとに管理
- **表示設定**: プロジェクトごとに配置と配色を選ぶ

### まだできないこと

- **ウィジェットの高さ自動調整**: 公開ページが高さを送らない
- **タグ**: 保存処理はあるが編集する画面がない
- **動画でのお客様の声**: 未実装です

### 手元で動かす

Node.js 22と[Supabase](https://supabase.com)のプロジェクトが必要です。

1. コードを取得して、必要なパッケージを入れます。

   ```bash
   git clone https://github.com/postcabinets-jp/testimonial-wall.git
   cd testimonial-wall
   npm install
   ```

2. SupabaseのSQLエディタで、次のファイルを実行します。

   - `supabase/migrations/001_initial_schema.sql`

3. 上の英語の手順3と同じ内容で`.env.local`を作ります。

4. `npm run dev`で起動し、http://localhost:3000 を開きます。

`npm test`で入力チェックの単体テストが動きます。画面を通したテストはまだありません。

## License

[MIT](LICENSE)

---

Built by [POSTCABINETS](https://post-cabinets.com) in Osaka, Japan. More projects: [github.com/postcabinets-jp](https://github.com/postcabinets-jp)
