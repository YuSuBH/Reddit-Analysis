import SubredditForm from "@/components/SubredditForm";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-100 px-4 py-8">
      <main className="w-full max-w-2xl rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm sm:p-10">
        <div className="space-y-3 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">
            Reddit Analytics
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Explore live subreddit trends
          </h1>
          <p className="mx-auto max-w-xl text-sm text-zinc-600 sm:text-base">
            Enter a subreddit and view fresh engagement stats, top posts, and a
            simple trend line.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-xl">
          <SubredditForm />
        </div>

        <p className="mt-4 text-center text-xs text-zinc-500">
          Example: reactjs, nextjs, webdev
        </p>
      </main>
    </div>
  );
}
