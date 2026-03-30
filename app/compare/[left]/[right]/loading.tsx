export default function LoadingComparePage() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="space-y-3 rounded-2xl border border-[#ccc] bg-white p-6">
        <div className="skeleton h-4 w-28 rounded" />
        <div className="skeleton h-8 w-80 rounded" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {Array.from({ length: 2 }).map((_, index) => (
          <div
            key={index}
            className="space-y-4 rounded-2xl border border-[#ccc] bg-[#f8f9fa] p-5"
          >
            <div className="skeleton h-6 w-32 rounded" />
            <div className="skeleton h-32 rounded-xl" />
            <div className="skeleton h-72 rounded-xl" />
          </div>
        ))}
      </div>
    </div>
  );
}
