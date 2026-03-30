import Link from "next/link";

import Charts from "@/components/Charts";
import PostsTable from "@/components/PostsTable";
import StatsCards from "@/components/StatsCards";
import { getBasicStats, getTopPosts, getTrendPoints } from "@/lib/analytics";
import { getSubredditData, SubredditDataError } from "@/lib/reddit";

type SubredditPageProps = {
  params: Promise<{ name: string }>;
};

function friendlyErrorMessage(error: unknown): string {
  if (error instanceof SubredditDataError) {
    if (error.code === "invalid_subreddit") {
      return error.message;
    }

    if (error.code === "not_found") {
      return "We could not find that subreddit. Double-check the name and try again.";
    }

    return "Reddit API failed to return data right now. Please try again shortly.";
  }

  return "Something went wrong while loading analytics.";
}

export default async function SubredditPage({
  params,
}: Readonly<SubredditPageProps>) {
  const { name } = await params;
  const subredditName = decodeURIComponent(name);
  let result: Awaited<ReturnType<typeof getSubredditData>> | null = null;
  let errorMessage: string | null = null;

  try {
    result = await getSubredditData(subredditName);
  } catch (error) {
    errorMessage = friendlyErrorMessage(error);
  }

  if (errorMessage || !result) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
        <Link
          href="/"
          className="text-sm text-zinc-600 underline underline-offset-4"
        >
          Back to search
        </Link>
        <div className="mt-8 rounded-xl border border-red-200 bg-red-50 p-6">
          <h1 className="text-2xl font-semibold text-zinc-900">
            Could not load subreddit analytics
          </h1>
          <p className="mt-2 text-sm text-red-700">
            {errorMessage ?? "Something went wrong."}
          </p>
        </div>
      </div>
    );
  }

  if (result.posts.length === 0) {
    return (
      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        <Link
          href="/"
          className="text-sm text-zinc-600 underline underline-offset-4"
        >
          Back to search
        </Link>
        <div className="mt-8 rounded-xl border border-zinc-200 bg-white p-6">
          <h1 className="text-2xl font-semibold text-zinc-900">
            r/{result.subreddit}
          </h1>
          <p className="mt-2 text-zinc-600">
            No posts were returned for this subreddit.
          </p>
        </div>
      </div>
    );
  }

  const stats = getBasicStats(result.posts);
  const topPosts = getTopPosts(result.posts, 5);
  const trendPoints = getTrendPoints(result.posts);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <div className="space-y-2">
        <Link
          href="/"
          className="text-sm text-zinc-600 underline underline-offset-4"
        >
          Back to search
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
          r/{result.subreddit}
        </h1>
        <p className="text-sm text-zinc-600">
          Top 25 hot posts with a 10-minute Supabase cache window.
        </p>
        {result.warning ? (
          <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
            {result.warning}
          </p>
        ) : null}
      </div>

      <StatsCards stats={stats} source={result.source} />
      <PostsTable posts={topPosts} />
      <Charts points={trendPoints} />
    </div>
  );
}
