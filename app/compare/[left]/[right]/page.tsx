import Link from "next/link";

import Charts from "@/components/Charts";
import StatsCards from "@/components/StatsCards";
import { getBasicStats, getTrendPoints } from "@/lib/analytics";
import { getSubredditData, SubredditDataError } from "@/lib/reddit";

type ComparePageProps = {
  params: Promise<{ left: string; right: string }>;
};

function getErrorMessage(error: unknown): string {
  if (error instanceof SubredditDataError) {
    if (error.code === "invalid_subreddit") {
      return error.message;
    }

    if (error.code === "not_found") {
      return "Subreddit not found.";
    }

    return "Reddit API failed to return data.";
  }

  return "Unexpected error while loading subreddit data.";
}

export default async function ComparePage({
  params,
}: Readonly<ComparePageProps>) {
  const { left, right } = await params;
  const leftName = decodeURIComponent(left);
  const rightName = decodeURIComponent(right);

  const [leftResult, rightResult] = await Promise.allSettled([
    getSubredditData(leftName),
    getSubredditData(rightName),
  ]);

  const leftData = leftResult.status === "fulfilled" ? leftResult.value : null;
  const rightData =
    rightResult.status === "fulfilled" ? rightResult.value : null;

  const leftError =
    leftResult.status === "rejected"
      ? getErrorMessage(leftResult.reason)
      : null;
  const rightError =
    rightResult.status === "rejected"
      ? getErrorMessage(rightResult.reason)
      : null;

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="surface-card motion-enter space-y-2 rounded-2xl p-5 sm:p-6">
        <Link
          href="/"
          className="text-sm font-medium text-[#0079d3] underline underline-offset-4"
        >
          Back to search
        </Link>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1a1a1b]">
          Compare r/{leftName} vs r/{rightName}
        </h1>
        <p className="text-sm text-[#4f5255]">
          Side-by-side snapshot for top posts, engagement stats, and post trend
          lines.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="motion-enter space-y-4 rounded-2xl border border-[#d9e0e8] bg-[#f7f9fb] p-4 sm:p-5">
          <h2 className="font-display text-2xl font-bold text-[#1a1a1b]">
            r/{leftName}
          </h2>
          {leftError || !leftData ? (
            <div className="rounded-xl border border-[#ffb79f] bg-[#fff4ef] p-4 text-sm text-[#b42318]">
              {leftError ?? "Could not load subreddit."}
            </div>
          ) : (
            <>
              <StatsCards
                stats={getBasicStats(leftData.posts)}
                source={leftData.source}
              />
              <Charts points={getTrendPoints(leftData.posts)} />
            </>
          )}
        </section>

        <section
          className="motion-enter space-y-4 rounded-2xl border border-[#d9e0e8] bg-[#f7f9fb] p-4 sm:p-5"
          style={{ animationDelay: "80ms" }}
        >
          <h2 className="font-display text-2xl font-bold text-[#1a1a1b]">
            r/{rightName}
          </h2>
          {rightError || !rightData ? (
            <div className="rounded-xl border border-[#ffb79f] bg-[#fff4ef] p-4 text-sm text-[#b42318]">
              {rightError ?? "Could not load subreddit."}
            </div>
          ) : (
            <>
              <StatsCards
                stats={getBasicStats(rightData.posts)}
                source={rightData.source}
              />
              <Charts points={getTrendPoints(rightData.posts)} />
            </>
          )}
        </section>
      </div>
    </div>
  );
}
