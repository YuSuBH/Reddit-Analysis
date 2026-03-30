# Reddit Analytics MVP

Next.js App Router project that fetches live subreddit data on demand, caches it in Supabase for 10 minutes, and renders simple analytics.

## Stack

- Next.js (App Router + TypeScript)
- Tailwind CSS
- Supabase (`@supabase/supabase-js`)
- Recharts
- TanStack Query (installed for future client-query expansion)

## Features

- Search any subreddit from the home page.
- Analyze any Reddit user from the home page.
- Fetch top 25 hot posts from Reddit public JSON endpoint.
- Fetch up to 200 recent user overview events from Reddit public JSON endpoint.
- Cache posts in Supabase with 10 minute TTL logic.
- Compute and display:
  - total posts
  - average upvotes
  - average comments
  - top 5 posts by score
  - trend line grouped by hour/day
- Compute and display user insights:
  - daily karma trends
  - hourly activity patterns
  - favorite subreddits by activity volume
- Handle invalid subreddit names, missing subreddit, API failures, and empty results.

## Project Structure

```txt
app/
	page.tsx
	subreddit/[name]/page.tsx
	subreddit/[name]/loading.tsx
	user/[username]/page.tsx
	user/[username]/loading.tsx
components/
	SubredditForm.tsx
	UserForm.tsx
	StatsCards.tsx
	PostsTable.tsx
	Charts.tsx
	UserKarmaChart.tsx
lib/
	supabaseClient.ts
	reddit.ts
	analytics.ts
types/
	index.ts
supabase/
	posts.sql
```

## Environment Variables

Copy `.env.example` to `.env.local` and fill values:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Supabase Setup

Run SQL in `supabase/posts.sql`:

```sql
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
```

For MVP, ensure your Supabase table permissions allow select and upsert from this app.

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Cache Logic

When visiting `/subreddit/[name]`:

1. Read posts from Supabase where subreddit matches and fetched_at is within 10 minutes.
2. If found, return cached rows.
3. If not found, fetch from Reddit, upsert into Supabase, and return fresh rows.

## Compare Mode

Use the compare route to view two subreddits side-by-side:

- `/compare/reactjs/nextjs`

The page renders basic stats and trend charts for both subreddits in parallel.

## User Analyzer

Use the user route to inspect public user behavior:

- `/user/spez`

The page renders karma trends, activity patterns (UTC hour buckets), and favorite subreddits.

## Notes

- No background workers.
- No Redis.
- Fetch capped at 25 posts.
- Upsert uses primary key `id` to avoid duplicates.
