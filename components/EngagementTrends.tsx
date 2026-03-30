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
        <h2 className="font-display text-lg font-semibold text-[#1a1a1b]">
          Trending posts by engagement
        </h2>
        <div className="panel motion-enter rounded-xl p-6 text-center">
          <p className="text-sm text-[#586272]">
            Not enough data yet. Check back after a few fetches to see trending
            posts.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-3">
      <h2 className="font-display text-lg font-semibold text-[#1a1a1b]">
        Trending posts by engagement
      </h2>
      <div className="space-y-2">
        {trends.map((trend, index) => (
          <article
            key={trend.post_id}
            className="panel motion-enter rounded-xl p-4"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="line-clamp-2 text-sm font-medium text-[#1a1a1b]">
                  {trend.title}
                </p>
                <p className="mt-1 text-xs text-[#586272]">
                  {trend.hoursAgo}h ago
                </p>
              </div>
              <div className="flex items-center gap-4 text-right text-xs font-medium">
                <div>
                  <p className="text-[#1a1a1b]">
                    {trend.scoreChange >= 0 ? "+" : ""}
                    {trend.scoreChange}
                  </p>
                  <p className="text-[#586272]">upvotes</p>
                </div>
                <div>
                  <p className="text-[#1a1a1b]">
                    {trend.commentsChange >= 0 ? "+" : ""}
                    {trend.commentsChange}
                  </p>
                  <p className="text-[#586272]">comments</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
