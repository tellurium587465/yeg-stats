-- YeG Stats Database Schema

-- プレイヤーテーブル
create table if not exists players (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  name text not null,
  discord_id text,
  region text default '横須賀市内',
  bio text,
  avatar_url text,
  created_at timestamptz default now()
);

-- チームテーブル
create table if not exists teams (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  game_title text not null,
  region text,
  logo_url text,
  created_at timestamptz default now()
);

-- チームメンバーテーブル
create table if not exists team_members (
  id uuid primary key default gen_random_uuid(),
  team_id uuid references teams(id) on delete cascade,
  player_id uuid references players(id) on delete cascade,
  role text,
  joined_at date default current_date,
  left_at date,
  is_active boolean default true
);

-- 大会テーブル
create table if not exists tournaments (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  game_title text not null,
  held_at timestamptz not null,
  location text,
  organizer text,
  description text,
  created_at timestamptz default now()
);

-- 試合テーブル
create table if not exists matches (
  id uuid primary key default gen_random_uuid(),
  tournament_id uuid references tournaments(id) on delete cascade,
  round text,
  team_a_id uuid references teams(id),
  team_b_id uuid references teams(id),
  score_a integer,
  score_b integer,
  mvp_player_id uuid references players(id),
  notes text,
  played_at timestamptz,
  created_at timestamptz default now()
);

-- イベントテーブル（PR分析用）
create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  event_date date not null,
  category text,
  description text,
  created_at timestamptz default now()
);

-- PR指標テーブル
create table if not exists pr_metrics (
  id uuid primary key default gen_random_uuid(),
  recorded_at date not null,
  platform text not null check (platform in ('twitter', 'instagram', 'tiktok')),
  followers integer default 0,
  impressions integer default 0,
  engagements integer default 0,
  created_at timestamptz default now()
);

-- 個人KPIテーブル
create table if not exists kpi_targets (
  id uuid primary key default gen_random_uuid(),
  month date not null,
  platform text not null,
  metric text not null,
  target_value integer not null,
  actual_value integer,
  created_at timestamptz default now()
);

-- RLS policies
alter table players enable row level security;
alter table teams enable row level security;
alter table team_members enable row level security;
alter table tournaments enable row level security;
alter table matches enable row level security;
alter table events enable row level security;
alter table pr_metrics enable row level security;
alter table kpi_targets enable row level security;

-- 全員が読み取り可能（公開データ）
create policy "public read players" on players for select using (true);
create policy "public read teams" on teams for select using (true);
create policy "public read team_members" on team_members for select using (true);
create policy "public read tournaments" on tournaments for select using (true);
create policy "public read matches" on matches for select using (true);
create policy "public read events" on events for select using (true);
create policy "public read pr_metrics" on pr_metrics for select using (true);
create policy "public read kpi_targets" on kpi_targets for select using (true);

-- 認証済みユーザーが書き込み可能
create policy "auth insert players" on players for insert with check (auth.role() = 'authenticated');
create policy "auth insert teams" on teams for insert with check (auth.role() = 'authenticated');
create policy "auth insert team_members" on team_members for insert with check (auth.role() = 'authenticated');
create policy "auth insert tournaments" on tournaments for insert with check (auth.role() = 'authenticated');
create policy "auth insert matches" on matches for insert with check (auth.role() = 'authenticated');
create policy "auth insert events" on events for insert with check (auth.role() = 'authenticated');
create policy "auth insert pr_metrics" on pr_metrics for insert with check (auth.role() = 'authenticated');
create policy "auth insert kpi_targets" on kpi_targets for insert with check (auth.role() = 'authenticated');
create policy "auth update pr_metrics" on pr_metrics for update using (auth.role() = 'authenticated');
create policy "auth update kpi_targets" on kpi_targets for update using (auth.role() = 'authenticated');
create policy "auth update tournaments" on tournaments for update using (auth.role() = 'authenticated');
create policy "auth update matches" on matches for update using (auth.role() = 'authenticated');
