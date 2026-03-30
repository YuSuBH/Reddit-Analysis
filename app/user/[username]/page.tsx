import Link from "next/link";

import UserKarmaChart from "@/components/UserKarmaChart";
import {
  getFavoriteSubreddits,
  getUserActivityPatterns,
  getUserKarmaTrendPoints,
} from "@/lib/analytics";
import { fetchUserActivities, UserDataError } from "@/lib/reddit";

type UserPageProps = {
  params: Promise<{ username: string }>;
};

const numberFormat = new Intl.NumberFormat();

function getUserErrorMessage(error: unknown): string {
  if (error instanceof UserDataError) {
    if (error.code === "invalid_username") {
      return error.message;
    }

    if (error.code === "not_found") {
      return "We could not find that Reddit user. Double-check the username and try again.";
    }

    return "Reddit API failed to return user data right now. Please try again shortly.";
  }

  return "Something went wrong while loading user analytics.";
}

export default async function UserPage({ params }: Readonly<UserPageProps>) {
  const { username } = await params;
  const decodedUsername = decodeURIComponent(username);

  let activities: Awaited<ReturnType<typeof fetchUserActivities>> | null = null;
  let errorMessage: string | null = null;

  try {
    activities = await fetchUserActivities(decodedUsername);
  } catch (error) {
    errorMessage = getUserErrorMessage(error);
  }

  if (errorMessage || !activities) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
        <Link
          href="/"
          className="text-sm font-medium text-[#0079d3] underline underline-offset-4"
        >
          Back to search
        </Link>
        <div className="mt-8 rounded-2xl border border-[#ffb79f] bg-[#fff4ef] p-6 shadow-[0_6px_18px_rgba(26,26,27,0.08)]">
          <h1 className="text-2xl font-semibold text-[#1a1a1b]">
            Could not load user analytics
          </h1>
          <p className="mt-2 text-sm text-[#b42318]">
            {errorMessage ?? "Something went wrong."}
          </p>
        </div>
      </div>
    );
  }

  if (activities.length === 0) {
    return (
      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        <Link
          href="/"
          className="text-sm font-medium text-[#0079d3] underline underline-offset-4"
        >
          Back to search
        </Link>
        <div className="mt-8 rounded-2xl border border-[#ccc] bg-white p-6 shadow-[0_6px_18px_rgba(26,26,27,0.08)]">
          <h1 className="text-2xl font-semibold text-[#1a1a1b]">
            u/{decodedUsername}
          </h1>
          <p className="mt-2 text-[#4f5255]">
            No recent public activity was returned for this user.
          </p>
        </div>
      </div>
    );
  }

  const karmaPoints = getUserKarmaTrendPoints(activities);
  const activityPatterns = getUserActivityPatterns(activities);
  const favoriteSubreddits = getFavoriteSubreddits(activities, 10);

  const maxPatternCount = activityPatterns.reduce(
    (max, point) => Math.max(max, point.count),
    1,
  );

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <div className="surface-card motion-enter space-y-3 rounded-2xl p-5 sm:p-6">
        <Link
          href="/"
          className="text-sm font-medium text-[#0079d3] underline underline-offset-4"
        >
          Back to search
        </Link>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1a1a1b]">
          u/{decodedUsername}
        </h1>
        <p className="text-sm text-[#4f5255]">
          Based on the latest {numberFormat.format(activities.length)} overview
          events from public Reddit data.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <UserKarmaChart points={karmaPoints} />

        <section className="space-y-3">
          <h2 className="font-display text-lg font-semibold text-[#1a1a1b]">
            Activity patterns
          </h2>
          <div className="panel motion-enter rounded-2xl p-4">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {activityPatterns.map((point) => (
                <div
                  key={point.label}
                  className="rounded-lg border border-[#e1e7ee] bg-[#f8fbff] p-2"
                >
                  <div className="flex items-center justify-between text-xs text-[#586272]">
                    <span>{point.label}</span>
                    <span>{point.count}</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#e7edf5]">
                    <div
                      className="h-full rounded-full bg-[#0079d3]"
                      style={{
                        width: `${Math.max((point.count / maxPatternCount) * 100, 2)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold text-[#1a1a1b]">
          Favorite subreddits
        </h2>
        <div className="panel motion-enter rounded-2xl p-4">
          {favoriteSubreddits.length === 0 ? (
            <p className="text-sm text-[#586272]">
              No subreddit activity found.
            </p>
          ) : (
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {favoriteSubreddits.map((item) => (
                <article
                  key={item.name}
                  className="rounded-xl border border-[#d9e0e8] bg-white p-3"
                >
                  <p className="text-sm font-semibold text-[#1a1a1b]">
                    r/{item.name}
                  </p>
                  <p className="mt-1 text-xs text-[#586272]">
                    {numberFormat.format(item.activityCount)} activities
                  </p>
                  <p className="text-xs text-[#586272]">
                    {item.totalScore >= 0 ? "+" : ""}
                    {numberFormat.format(item.totalScore)} net score
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
