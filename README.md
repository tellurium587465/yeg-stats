# YeG Stats

横須賀・神奈川ローカルeスポーツ戦績＆PR分析プラットフォーム

就活ポートフォリオ用フルスタックWebアプリケーション。

## 機能

### モジュールA：eスポーツ戦績トラッカー
- 大会・試合登録（VALORANT, Apex Legends, Splatoon など複数タイトル対応）
- プレイヤー・チーム管理
- 戦績ダッシュボード（勝率推移グラフ）
- 公開プロフィールページ（OGP対応、URL共有可）

### モジュールB：広報効果分析
- Twitter/X・Instagram・TikTok の週次指標記録
- イベントとSNS数値の相関グラフ
- 月次KPIトラッカー（目標設定・達成率表示）

## 技術スタック

| 領域 | 技術 |
|------|------|
| フロントエンド | Next.js 16 (App Router) + TypeScript |
| スタイリング | Tailwind CSS v4 |
| バックエンド | Next.js API Routes (Server Components) |
| データベース | PostgreSQL (Supabase) |
| 認証 | Supabase Auth |
| グラフ | Recharts |
| デプロイ | Vercel |

## セットアップ

### 1. Supabase プロジェクト作成

1. [supabase.com](https://supabase.com) でプロジェクトを作成
2. `supabase/schema.sql` の内容を SQL Editor で実行
3. プロジェクトの URL と anon key を控える

### 2. 環境変数設定

`.env.local` を編集:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxxxx...
```

### 3. 開発サーバー起動

```bash
npm install
npm run dev
```

`http://localhost:3000` でアクセス可能。

## ページ構成

| URL | 説明 |
|-----|------|
| `/` | ランディングページ |
| `/dashboard` | ダッシュボード（統計・グラフ） |
| `/tournaments` | 大会一覧 |
| `/tournaments/new` | 大会登録 |
| `/tournaments/[id]` | 大会詳細・試合結果 |
| `/players` | プレイヤー一覧 |
| `/players/new` | プレイヤー登録 |
| `/players/[id]` | プレイヤー詳細 |
| `/teams` | チーム一覧 |
| `/teams/new` | チーム登録 |
| `/pr` | SNS指標記録・グラフ |
| `/pr/kpi` | KPIトラッカー |
| `/profile/[id]` | 公開プロフィール（OGP対応） |
| `/login` | 管理者ログイン |

## DB スキーマ（ER図）

```
players ─┬─< team_members >─── teams
         │
         └─< matches.mvp_player_id

tournaments ──< matches >── teams (team_a / team_b)

events ─── (PR分析のタイムライン表示に使用)
pr_metrics ─── (週次SNS数値)
kpi_targets ─── (月次KPI目標)
```

## Vercel デプロイ

```bash
npx vercel --prod
```

環境変数を Vercel ダッシュボードにも設定してください。
