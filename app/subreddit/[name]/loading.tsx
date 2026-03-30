export default function LoadingSubredditPage() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="h-4 w-28 animate-pulse rounded bg-zinc-200" />
      <div className="h-8 w-64 animate-pulse rounded bg-zinc-200" />

      <div className="grid gap-3 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="h-28 animate-pulse rounded-xl border border-zinc-200 bg-zinc-100"
          />
        ))}
      </div>

      <div className="h-72 animate-pulse rounded-xl border border-zinc-200 bg-zinc-100" />
      <div className="h-72 animate-pulse rounded-xl border border-zinc-200 bg-zinc-100" />
    </div>
  );
}
