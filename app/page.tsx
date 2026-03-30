import SubredditForm from "@/components/SubredditForm";
import UserForm from "@/components/UserForm";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-8 sm:py-12">
      <main className="surface-card motion-enter w-full max-w-5xl rounded-3xl p-8 sm:p-10">
        <div className="space-y-3 text-center">
          <p className="font-display text-xs font-bold uppercase tracking-[0.28em] text-[#ff4500]">
            Reddit Analytics
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#1a1a1b] sm:text-4xl">
            Analyze subreddits and users
          </h1>
          <p className="mx-auto max-w-xl text-sm text-[#4f5255] sm:text-base">
            Track subreddit performance or inspect a user&apos;s public
            behavior, including karma trends, activity patterns, and favorite
            subreddits.
          </p>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <div
            className="motion-enter rounded-2xl border border-[#d9e0e8] bg-[#f7f9fb] p-5 sm:p-6"
            style={{ animationDelay: "90ms" }}
          >
            <h2 className="mb-3 font-display text-lg font-semibold text-[#1a1a1b]">
              Subreddit analyzer
            </h2>
            <SubredditForm />
            <p className="mt-3 text-xs text-[#6b6f74]">
              Example: reactjs, nextjs, webdev
            </p>
          </div>

          <div
            className="motion-enter rounded-2xl border border-[#d9e0e8] bg-[#f7f9fb] p-5 sm:p-6"
            style={{ animationDelay: "140ms" }}
          >
            <h2 className="mb-3 font-display text-lg font-semibold text-[#1a1a1b]">
              Reddit user analyzer
            </h2>
            <UserForm />
            <p className="mt-3 text-xs text-[#6b6f74]">
              Example: spez, kn0thing, AutoModerator
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
