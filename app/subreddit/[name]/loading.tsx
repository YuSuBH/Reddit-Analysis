export default function LoadingSubredditPage() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="h-4 w-28 animate-pulse rounded bg-[#cbd1d8]" />
      <div className="h-8 w-64 animate-pulse rounded bg-[#cbd1d8]" />

      <div className="grid gap-3 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="h-28 animate-pulse rounded-2xl border border-[#d8dde3] bg-[#eef1f4]"
          />
        ))}
      </div>

      <div className="h-72 animate-pulse rounded-2xl border border-[#d8dde3] bg-[#eef1f4]" />
      <div className="h-72 animate-pulse rounded-2xl border border-[#d8dde3] bg-[#eef1f4]" />
    </div>
  );
}
