-- 會考通（CAP Mastery）Supabase / PostgreSQL Schema
-- 支援國七～國九全科知識圖譜、前置關聯、SRS 錯題本、會考實戰與未來商用權限擴充

create extension if not exists "pgcrypto";

-- 1. 使用者與目標設定（封閉期 plan_tier 預設 beta_full，未來轉商用免改架構）
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  display_name text not null,
  role text not null default 'student' check (role in ('student', 'parent', 'teacher', 'admin')),
  plan_tier text not null default 'beta_full' check (plan_tier in ('beta_full', 'free', 'pro_monthly', 'cap_sprint_pass')),
  grade text not null default '9' check (grade in ('7', '8', '9')),
  exam_district text not null default 'jibei', -- 基北、桃連、竹苗、中投、台南、高雄等
  target_school text,
  cap_exam_date date not null default '2027-05-15',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. 科目定義
create table if not exists public.subjects (
  id text primary key, -- chinese, english, math, social, science, writing
  name text not null,
  color_token text not null,
  sort_order int not null default 0
);

-- 3. 國七～國九分冊單元
create table if not exists public.curriculum_units (
  id text primary key,
  subject_id text not null references public.subjects(id) on delete cascade,
  semester text not null check (semester in ('7A', '7B', '8A', '8B', '9A', '9B')),
  sub_discipline text, -- 例：歷史/地理/公民、生物/理化/地科
  title text not null,
  sort_order int not null default 0
);

-- 4. 原子知識點（含 108 課綱代碼與快取講義）
create table if not exists public.knowledge_nodes (
  id text primary key,
  unit_id text not null references public.curriculum_units(id) on delete cascade,
  subject_id text not null references public.subjects(id) on delete cascade,
  semester text not null check (semester in ('7A', '7B', '8A', '8B', '9A', '9B')),
  curriculum_code text, -- 例：N-7-1, A-8-3
  title text not null,
  summary text not null,
  key_points jsonb not null default '[]'::jsonb,
  misconceptions jsonb not null default '[]'::jsonb,
  cap_frequency text not null default 'high' check (cap_frequency in ('high', 'medium', 'low')),
  ai_generated boolean not null default false,
  created_at timestamptz not null default now()
);

-- 5. 知識點關聯表（融會貫通核心：前置觀念 / 延伸 / 跨科串聯）
create table if not exists public.knowledge_edges (
  id uuid primary key default gen_random_uuid(),
  from_node_id text not null references public.knowledge_nodes(id) on delete cascade,
  to_node_id text not null references public.knowledge_nodes(id) on delete cascade,
  relation_type text not null check (relation_type in ('prerequisite', 'extension', 'cross_subject')),
  note text,
  unique (from_node_id, to_node_id, relation_type)
);

-- 6. 題庫（隨堂檢核題＋歷屆會考真題＋作文／非選題）
create table if not exists public.questions (
  id text primary key,
  subject_id text not null references public.subjects(id) on delete cascade,
  source_type text not null check (source_type in ('practice', 'cap_past', 'mock', 'writing', 'math_non_choice')),
  cap_year int, -- 例：113, 114
  difficulty text not null default 'B' check (difficulty in ('A', 'B', 'C')),
  stem text not null,
  options jsonb, -- 選擇題選項陣列
  correct_answer text,
  explanation text not null,
  audio_transcript text, -- 英聽逐字稿或音檔路徑
  audio_url text,
  created_at timestamptz not null default now()
);

-- 7. 題目與知識點多對多關聯（答錯即可反推國七～國九弱點）
create table if not exists public.question_knowledge_links (
  question_id text not null references public.questions(id) on delete cascade,
  node_id text not null references public.knowledge_nodes(id) on delete cascade,
  primary key (question_id, node_id)
);

-- 8. 學生知識點熟練度與間隔重複（SRS）
create table if not exists public.user_node_mastery (
  user_id uuid not null references public.users(id) on delete cascade,
  node_id text not null references public.knowledge_nodes(id) on delete cascade,
  mastery_score int not null default 0 check (mastery_score between 0 and 100),
  feynman_passed boolean not null default false,
  review_count int not null default 0,
  last_studied_at timestamptz,
  next_review_at timestamptz,
  primary key (user_id, node_id)
);

-- 9. 智慧錯題本（支援線上自動收錄＋紙本考卷拍照匯入）
create table if not exists public.mistake_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  question_id text references public.questions(id) on delete set null,
  subject_id text not null references public.subjects(id) on delete cascade,
  node_id text references public.knowledge_nodes(id) on delete set null,
  custom_stem text,
  image_url text,
  user_wrong_answer text,
  correct_answer text,
  reflection_note text,
  srs_stage int not null default 0, -- 0:1天, 1:3天, 2:7天, 3:14天, 4:已精熟
  next_review_at timestamptz not null default now() + interval '1 day',
  resolved boolean not null default false,
  created_at timestamptz not null default now()
);

-- 10. 會考模擬測驗與 AI 作文／非選批改紀錄
create table if not exists public.exam_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  subject_id text not null references public.subjects(id) on delete cascade,
  attempt_type text not null check (attempt_type in ('full_mock', 'unit_quiz', 'writing', 'math_non_choice')),
  score_numeric numeric,
  cap_level text, -- A++, A+, A, B++, B+, B, C 或 1~6級分
  ai_feedback jsonb,
  weak_node_ids text[] default '{}',
  created_at timestamptz not null default now()
);

-- 11. Row Level Security (RLS) 安全性政策
alter table public.users enable row level security;
alter table public.subjects enable row level security;
alter table public.curriculum_units enable row level security;
alter table public.knowledge_nodes enable row level security;
alter table public.knowledge_edges enable row level security;
alter table public.questions enable row level security;
alter table public.question_knowledge_links enable row level security;
alter table public.user_node_mastery enable row level security;
alter table public.mistake_records enable row level security;
alter table public.exam_attempts enable row level security;

-- 公開唯讀教材／題庫表
drop policy if exists "Public read subjects" on public.subjects;
create policy "Public read subjects" on public.subjects for select using (true);

drop policy if exists "Public read curriculum_units" on public.curriculum_units;
create policy "Public read curriculum_units" on public.curriculum_units for select using (true);

drop policy if exists "Public read knowledge_nodes" on public.knowledge_nodes;
create policy "Public read knowledge_nodes" on public.knowledge_nodes for select using (true);

drop policy if exists "Public read knowledge_edges" on public.knowledge_edges;
create policy "Public read knowledge_edges" on public.knowledge_edges for select using (true);

drop policy if exists "Public read questions" on public.questions;
create policy "Public read questions" on public.questions for select using (true);

drop policy if exists "Public read question_knowledge_links" on public.question_knowledge_links;
create policy "Public read question_knowledge_links" on public.question_knowledge_links for select using (true);

-- 使用者私人資料表（僅本人可讀寫）
drop policy if exists "Users manage own profile" on public.users;
create policy "Users manage own profile" on public.users
  for all using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "Users manage own node mastery" on public.user_node_mastery;
create policy "Users manage own node mastery" on public.user_node_mastery
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "Users manage own mistakes" on public.mistake_records;
create policy "Users manage own mistakes" on public.mistake_records
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "Users manage own exam attempts" on public.exam_attempts;
create policy "Users manage own exam attempts" on public.exam_attempts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
