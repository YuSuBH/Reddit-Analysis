export default function LoadingSubredditPage() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="skeleton h-4 w-28 rounded" />
      <div className="skeleton h-8 w-64 rounded" />

      <div className="grid gap-3 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="skeleton h-28 rounded-2xl border border-[#d8dde3]"
          />
        ))}
      </div>

      <div className="skeleton h-72 rounded-2xl border border-[#d8dde3]" />
      <div className="skeleton h-72 rounded-2xl border border-[#d8dde3]" />
    </div>
  );
}
