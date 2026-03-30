import Link from "next/link";

import Charts from "@/components/Charts";
import CompareQuickAction from "@/components/CompareQuickAction";
import EngagementTrends from "@/components/EngagementTrends";
import PostsTable from "@/components/PostsTable";
import StatsCards from "@/components/StatsCards";
import {
  getBasicStats,
  getEngagementTrends,
  getTrendPoints,
} from "@/lib/analytics";
import {
  getEngagementTrendsData,
  getSubredditData,
  SubredditDataError,
} from "@/lib/reddit";
import type { EngagementTrend } from "@/types";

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
          className="text-sm font-medium text-[#0079d3] underline underline-offset-4"
        >
          Back to search
        </Link>
        <div className="mt-8 rounded-2xl border border-[#ffb79f] bg-[#fff4ef] p-6 shadow-[0_6px_18px_rgba(26,26,27,0.08)]">
          <h1 className="text-2xl font-semibold text-[#1a1a1b]">
            Could not load subreddit analytics
          </h1>
          <p className="mt-2 text-sm text-[#b42318]">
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
          className="text-sm font-medium text-[#0079d3] underline underline-offset-4"
        >
          Back to search
        </Link>
        <div className="mt-8 rounded-2xl border border-[#ccc] bg-white p-6 shadow-[0_6px_18px_rgba(26,26,27,0.08)]">
          <h1 className="text-2xl font-semibold text-[#1a1a1b]">
            r/{result.subreddit}
          </h1>
          <p className="mt-2 text-[#4f5255]">
            No posts were returned for this subreddit.
          </p>
        </div>
      </div>
    );
  }

  const stats = getBasicStats(result.posts);
  const trendPoints = getTrendPoints(result.posts);

  let trendingPosts: EngagementTrend[] = [];
  try {
    const snapshots = await getEngagementTrendsData(subredditName, 24);
    trendingPosts = getEngagementTrends(snapshots, 5);
  } catch (error) {
    console.warn("Failed to load engagement trends:", error);
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <div className="surface-card motion-enter space-y-3 rounded-2xl p-5 sm:p-6">
        <Link
          href="/"
          className="text-sm font-medium text-[#0079d3] underline underline-offset-4"
        >
          Back to search
        </Link>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1a1a1b]">
          r/{result.subreddit}
        </h1>
        <p className="text-sm text-[#4f5255]">
          Top 25 hot posts with a 10-minute Supabase cache window.
        </p>
        <CompareQuickAction currentSubreddit={result.subreddit} />
        {result.warning ? (
          <p className="rounded-lg border border-[#ffd8a8] bg-[#fff8eb] px-3 py-2 text-xs text-[#9f5f00]">
            {result.warning}
          </p>
        ) : null}
      </div>

      <StatsCards stats={stats} source={result.source} />
      <PostsTable posts={result.posts} />
      <Charts points={trendPoints} />
      <EngagementTrends trends={trendingPosts} />
    </div>
  );
}
