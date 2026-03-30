import type { EngagementTrend } from "@/types";

type EngagementTrendsProps = {
  trends: EngagementTrend[];
};

export default function EngagementTrends({
  trends,
}: Readonly<EngagementTrendsProps>) {
  if (trends.length === 0) {
    return (
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-zinc-900">
          Trending posts by engagement
        </h2>
        <div className="rounded-xl border border-zinc-200 bg-white p-6 text-center">
          <p className="text-sm text-zinc-600">
            Not enough data yet. Check back after a few fetches to see trending
            posts.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold text-zinc-900">
        Trending posts by engagement
      </h2>
      <div className="space-y-2">
        {trends.map((trend) => (
          <article
            key={trend.post_id}
            className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-zinc-900 line-clamp-2">
                  {trend.title}
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  {trend.hoursAgo}h ago
                </p>
              </div>
              <div className="flex items-center gap-4 text-right text-xs font-medium">
                <div>
                  <p className="text-zinc-900">
                    {trend.scoreChange >= 0 ? "+" : ""}
                    {trend.scoreChange}
                  </p>
                  <p className="text-zinc-500">upvotes</p>
                </div>
                <div>
                  <p className="text-zinc-900">
                    {trend.commentsChange >= 0 ? "+" : ""}
                    {trend.commentsChange}
                  </p>
                  <p className="text-zinc-500">comments</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
