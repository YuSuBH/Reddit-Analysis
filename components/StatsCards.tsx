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
        <h2 className="text-lg font-semibold text-zinc-900">Basic Stats</h2>
        <span className="rounded-full border border-zinc-300 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600">
          Source: {source === "cache" ? "Supabase cache" : "Reddit API"}
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {cards.map((card) => (
          <article
            key={card.label}
            className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
              {card.label}
            </p>
            <p className="mt-2 text-2xl font-semibold text-zinc-900">
              {card.value}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
