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
