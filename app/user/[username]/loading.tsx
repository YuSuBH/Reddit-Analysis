export default function LoadingUserPage() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="skeleton h-4 w-32 rounded" />
      <div className="skeleton h-8 w-72 rounded" />

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="skeleton h-72 rounded-2xl border border-[#d8dde3]" />
        <div className="skeleton h-72 rounded-2xl border border-[#d8dde3]" />
      </div>

      <div className="skeleton h-64 rounded-2xl border border-[#d8dde3]" />
    </div>
  );
}
