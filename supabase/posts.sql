create table if not exists public.posts (
  id text primary key,
  subreddit text not null,
  title text not null,
  score integer not null,
  num_comments integer not null,
  created_at timestamp not null,
  fetched_at timestamp not null
);

create index if not exists posts_subreddit_fetched_at_idx
  on public.posts (subreddit, fetched_at desc);

create table if not exists public.post_snapshots (
  id bigserial primary key,
  post_id text not null,
  subreddit text not null,
  title text not null,
  score integer not null,
  num_comments integer not null,
  captured_at timestamp not null
);

create index if not exists post_snapshots_post_id_captured_at_idx
  on public.post_snapshots (post_id, captured_at desc);

create index if not exists post_snapshots_subreddit_captured_at_idx
  on public.post_snapshots (subreddit, captured_at desc);
