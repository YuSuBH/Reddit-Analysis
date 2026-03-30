import SubredditForm from "@/components/SubredditForm";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-8 sm:py-12">
      <main className="surface-card motion-enter w-full max-w-3xl rounded-3xl p-8 sm:p-10">
        <div className="space-y-3 text-center">
          <p className="font-display text-xs font-bold uppercase tracking-[0.28em] text-[#ff4500]">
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

        <div className="motion-enter mx-auto mt-8 max-w-xl rounded-2xl border border-[#d9e0e8] bg-[#f7f9fb] p-5 sm:p-6" style={{ animationDelay: "90ms" }}>
          <SubredditForm />
        </div>

        <p className="mt-4 text-center text-xs text-[#6b6f74]">
          Example: reactjs, nextjs, webdev
        </p>
      </main>
    </div>
  );
}
