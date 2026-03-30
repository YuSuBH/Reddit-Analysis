import {
  getSupabaseConfigError,
  getSupabaseServerClient,
} from "@/lib/supabaseClient";
import type {
  PostRow,
  PostSnapshot,
  RedditPost,
  SubredditDataResult,
  UserActivity,
} from "@/types";

const REDDIT_BASE_URL = "https://www.reddit.com";
const MAX_POSTS = 25;
const CACHE_TTL_MINUTES = 10;

export class SubredditDataError extends Error {
  code: "invalid_subreddit" | "not_found" | "reddit_failure";

  constructor(
    code: "invalid_subreddit" | "not_found" | "reddit_failure",
    message: string,
  ) {
    super(message);
    this.name = "SubredditDataError";
    this.code = code;
  }
}

export class UserDataError extends Error {
  code: "invalid_username" | "not_found" | "reddit_failure";

  constructor(
    code: "invalid_username" | "not_found" | "reddit_failure",
    message: string,
  ) {
    super(message);
    this.name = "UserDataError";
    this.code = code;
  }
}

function normalizeSubredditName(value: string): string {
  return value.trim().replace(/^r\//i, "").toLowerCase();
}

function normalizeUsername(value: string): string {
  return value.trim().replace(/^u\//i, "");
}

function validateSubredditName(subreddit: string): void {
  const valid = /^[A-Za-z0-9_]{3,21}$/.test(subreddit);
  if (!valid) {
    throw new SubredditDataError(
      "invalid_subreddit",
      "Subreddit name must be 3-21 characters and use only letters, numbers, or underscore.",
    );
  }
}

function validateUsername(username: string): void {
  const valid = /^[A-Za-z0-9_-]{3,20}$/.test(username);
  if (!valid) {
    throw new UserDataError(
      "invalid_username",
      "Username must be 3-20 characters and use only letters, numbers, underscore, or hyphen.",
    );
  }
}

export async function fetchSubredditPosts(
  subreddit: string,
): Promise<RedditPost[]> {
  const normalizedSubreddit = normalizeSubredditName(subreddit);
  validateSubredditName(normalizedSubreddit);

  const url = `${REDDIT_BASE_URL}/r/${normalizedSubreddit}/hot.json?limit=${MAX_POSTS}&raw_json=1`;
  const response = await fetch(url, {
    headers: {
      "User-Agent": "reddit-analytics-mvp/1.0",
    },
    next: { revalidate: 0 },
  });

  if (response.status === 404) {
    throw new SubredditDataError(
      "not_found",
      `r/${normalizedSubreddit} was not found.`,
    );
  }

  if (!response.ok) {
    throw new SubredditDataError(
      "reddit_failure",
      `Reddit API request failed with status ${response.status}.`,
    );
  }

  const data = (await response.json()) as {
    data?: { children?: Array<{ data?: Record<string, unknown> }> };
  };

  const children = data?.data?.children ?? [];

  return children
    .map((child) => {
      const post = child?.data ?? {};

      return {
        id: String(post.id ?? "").trim(),
        title: String(post.title ?? "Untitled").trim(),
        score: Number(post.score ?? 0),
        num_comments: Number(post.num_comments ?? 0),
        created_utc: Number(post.created_utc ?? 0),
        author: String(post.author ?? "[deleted]"),
      };
    })
    .filter((post) => post.id.length > 0)
    .slice(0, MAX_POSTS);
}

function toPostRows(
  subreddit: string,
  posts: RedditPost[],
  fetchedAtIso: string,
): PostRow[] {
  return posts.map((post) => ({
    id: post.id,
    subreddit,
    title: post.title,
    score: post.score,
    num_comments: post.num_comments,
    created_at: new Date(post.created_utc * 1000).toISOString(),
    fetched_at: fetchedAtIso,
  }));
}

function toPostSnapshots(
  subreddit: string,
  posts: RedditPost[],
  capturedAtIso: string,
) {
  return posts.map((post) => ({
    post_id: post.id,
    subreddit,
    title: post.title,
    score: post.score,
    num_comments: post.num_comments,
    captured_at: capturedAtIso,
  }));
}

export async function getSubredditData(
  subreddit: string,
): Promise<SubredditDataResult> {
  const normalizedSubreddit = normalizeSubredditName(subreddit);
  validateSubredditName(normalizedSubreddit);

  const supabase = getSupabaseServerClient();
  const configError = getSupabaseConfigError();

  const cacheThresholdIso = new Date(
    Date.now() - CACHE_TTL_MINUTES * 60 * 1000,
  ).toISOString();

  let warning: string | undefined = configError ?? undefined;

  if (supabase) {
    const { data: cachedRows, error: cacheError } = await supabase
      .from("posts")
      .select("id,subreddit,title,score,num_comments,created_at,fetched_at")
      .eq("subreddit", normalizedSubreddit)
      .gte("fetched_at", cacheThresholdIso)
      .order("created_at", { ascending: false })
      .limit(MAX_POSTS);

    if (cacheError) {
      warning = `Supabase cache read failed: ${cacheError.message}`;
    }

    if (!cacheError && cachedRows && cachedRows.length > 0) {
      return {
        subreddit: normalizedSubreddit,
        posts: cachedRows,
        source: "cache",
        warning,
      };
    }
  }

  const freshPosts = await fetchSubredditPosts(normalizedSubreddit);
  const fetchedAtIso = new Date().toISOString();
  const mappedFreshPosts = toPostRows(
    normalizedSubreddit,
    freshPosts,
    fetchedAtIso,
  );

  if (supabase && mappedFreshPosts.length > 0) {
    const { error: upsertError } = await supabase
      .from("posts")
      .upsert(mappedFreshPosts, { onConflict: "id" });

    if (upsertError) {
      warning = warning
        ? `${warning} | Supabase upsert failed: ${upsertError.message}`
        : `Supabase upsert failed: ${upsertError.message}`;
    }

    const snapshots = toPostSnapshots(
      normalizedSubreddit,
      freshPosts,
      fetchedAtIso,
    );
    const { error: snapshotError } = await supabase
      .from("post_snapshots")
      .insert(snapshots);

    if (snapshotError) {
      warning = warning
        ? `${warning} | Snapshot write failed: ${snapshotError.message}`
        : `Snapshot write failed: ${snapshotError.message}`;
    }
  }

  return {
    subreddit: normalizedSubreddit,
    posts: mappedFreshPosts,
    source: "reddit",
    warning,
  };
}

export async function getEngagementTrendsData(
  subreddit: string,
  hoursLookback: number = 24,
): Promise<PostSnapshot[]> {
  const normalizedSubreddit = normalizeSubredditName(subreddit);
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return [];
  }

  const thresholdIso = new Date(
    Date.now() - hoursLookback * 60 * 60 * 1000,
  ).toISOString();

  const { data: snapshots, error } = await supabase
    .from("post_snapshots")
    .select("post_id,subreddit,title,score,num_comments,captured_at")
    .eq("subreddit", normalizedSubreddit)
    .gte("captured_at", thresholdIso)
    .order("captured_at", { ascending: false });

  if (error) {
    console.warn("Engagement trends fetch failed:", error.message);
    return [];
  }

  return snapshots ?? [];
}

type UserOverviewListingResponse = {
  data?: {
    after?: string | null;
    children?: Array<{
      kind?: string;
      data?: {
        name?: unknown;
        subreddit?: unknown;
        score?: unknown;
        created_utc?: unknown;
      };
    }>;
  };
};

const USER_ACTIVITY_LIMIT = 100;
const USER_ACTIVITY_PAGE_LIMIT = 2;

export async function fetchUserActivities(
  username: string,
): Promise<UserActivity[]> {
  const normalizedUsername = normalizeUsername(username);
  validateUsername(normalizedUsername);

  let after: string | null | undefined;
  const activities: UserActivity[] = [];

  for (let page = 0; page < USER_ACTIVITY_PAGE_LIMIT; page += 1) {
    const params = new URLSearchParams({
      limit: String(USER_ACTIVITY_LIMIT),
      raw_json: "1",
    });

    if (after) {
      params.set("after", after);
    }

    const url = `${REDDIT_BASE_URL}/user/${encodeURIComponent(normalizedUsername)}/overview.json?${params.toString()}`;
    const response = await fetch(url, {
      headers: {
        "User-Agent": "reddit-analytics-mvp/1.0",
      },
      next: { revalidate: 0 },
    });

    if (response.status === 404) {
      throw new UserDataError(
        "not_found",
        `u/${normalizedUsername} was not found.`,
      );
    }

    if (!response.ok) {
      throw new UserDataError(
        "reddit_failure",
        `Reddit API request failed with status ${response.status}.`,
      );
    }

    const payload = (await response.json()) as UserOverviewListingResponse;
    const children = payload?.data?.children ?? [];

    const mapped = children
      .map((child) => {
        const raw = child?.data;
        const kind = child?.kind === "t1" ? "comment" : "post";

        const createdUtc = Number(raw?.created_utc ?? 0);
        const createdAt = new Date(createdUtc * 1000);

        return {
          id: String(raw?.name ?? "").trim(),
          username: normalizedUsername,
          subreddit: String(raw?.subreddit ?? "").trim(),
          kind,
          score: Number(raw?.score ?? 0),
          created_at: Number.isNaN(createdAt.getTime())
            ? ""
            : createdAt.toISOString(),
        } as UserActivity;
      })
      .filter((item) => item.id && item.subreddit && item.created_at);

    activities.push(...mapped);
    after = payload?.data?.after;

    if (!after || children.length === 0) {
      break;
    }
  }

  return activities;
}
