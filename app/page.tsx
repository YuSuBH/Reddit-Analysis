import SubredditForm from "@/components/SubredditForm";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-8 sm:py-12">
      <main className="w-full max-w-3xl rounded-3xl border border-[#ccc] bg-white p-8 shadow-[0_8px_24px_rgba(26,26,27,0.12)] sm:p-10">
        <div className="space-y-3 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff4500]">
            Reddit Analytics
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#1a1a1b] sm:text-4xl">
            Explore live subreddit trends
          </h1>
          <p className="mx-auto max-w-xl text-sm text-[#4f5255] sm:text-base">
            Enter a subreddit and view fresh engagement stats, top posts, and a
            simple trend line.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-[#e4e6eb] bg-[#f8f9fa] p-5 sm:p-6">
          <SubredditForm />
        </div>

        <p className="mt-4 text-center text-xs text-[#6b6f74]">
          Example: reactjs, nextjs, webdev
        </p>
      </main>
    </div>
  );
}
