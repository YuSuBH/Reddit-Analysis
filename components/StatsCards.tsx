import type { BasicStats, CacheSource } from "@/types";

type StatsCardsProps = {
  stats: BasicStats;
  source: CacheSource;
};

const numberFormat = new Intl.NumberFormat();

export default function StatsCards({
  stats,
  source,
}: Readonly<StatsCardsProps>) {
  const cards = [
    { label: "Posts", value: numberFormat.format(stats.totalPosts) },
    { label: "Avg Upvotes", value: numberFormat.format(stats.averageUpvotes) },
    {
      label: "Avg Comments",
      value: numberFormat.format(stats.averageComments),
    },
  ];

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-lg font-semibold text-[#1a1a1b]">
          Basic Stats
        </h2>
        <span className="rounded-full border border-[#b7dcf7] bg-[#eef7ff] px-3 py-1 text-xs font-semibold text-[#0079d3]">
          Source: {source === "cache" ? "Supabase cache" : "Reddit API"}
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {cards.map((card, index) => (
          <article
            key={card.label}
            className="panel motion-enter rounded-2xl p-4"
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <p className="text-xs uppercase tracking-[0.18em] text-[#6b6f74]">
              {card.label}
            </p>
            <p className="mt-2 text-2xl font-bold text-[#1a1a1b]">
              {card.value}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
