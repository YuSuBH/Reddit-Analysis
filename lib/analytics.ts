import type {
  ActivityPatternPoint,
  BasicStats,
  EngagementTrend,
  FavoriteSubreddit,
  KarmaTrendPoint,
  PostRow,
  PostSnapshot,
  TrendPoint,
  UserActivity,
} from "@/types";

export function getBasicStats(posts: PostRow[]): BasicStats {
  if (posts.length === 0) {
    return { totalPosts: 0, averageUpvotes: 0, averageComments: 0 };
  }

  const totalUpvotes = posts.reduce((sum, post) => sum + post.score, 0);
  const totalComments = posts.reduce((sum, post) => sum + post.num_comments, 0);

  return {
    totalPosts: posts.length,
    averageUpvotes: Math.round(totalUpvotes / posts.length),
    averageComments: Math.round(totalComments / posts.length),
  };
}

export function getTopPosts(posts: PostRow[], limit = 5): PostRow[] {
  return [...posts].sort((a, b) => b.score - a.score).slice(0, limit);
}

function getBucketStart(date: Date, groupBy: "hour" | "day"): Date {
  const bucket = new Date(date);
  bucket.setMinutes(0, 0, 0);

  if (groupBy === "day") {
    bucket.setHours(0, 0, 0, 0);
  }

  return bucket;
}

function chooseTrendGrouping(posts: PostRow[]): "hour" | "day" {
  if (posts.length < 2) {
    return "hour";
  }

  const times = posts
    .map((post) => new Date(post.created_at).getTime())
    .filter((value) => Number.isFinite(value))
    .sort((a, b) => a - b);

  const spanMs = times[times.length - 1] - times[0];
  const twoDaysMs = 48 * 60 * 60 * 1000;

  return spanMs > twoDaysMs ? "day" : "hour";
}

export function getTrendPoints(posts: PostRow[]): TrendPoint[] {
  if (posts.length === 0) {
    return [];
  }

  const grouping = chooseTrendGrouping(posts);
  const bucketCounts = new Map<string, number>();

  posts.forEach((post) => {
    const createdAt = new Date(post.created_at);
    if (Number.isNaN(createdAt.getTime())) {
      return;
    }

    const bucketStart = getBucketStart(createdAt, grouping).toISOString();
    bucketCounts.set(bucketStart, (bucketCounts.get(bucketStart) ?? 0) + 1);
  });

  return [...bucketCounts.entries()]
    .sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime())
    .map(([bucketStart, count]) => {
      const date = new Date(bucketStart);
      const label =
        grouping === "day"
          ? date.toLocaleDateString(undefined, {
              month: "short",
              day: "numeric",
            })
          : date.toLocaleTimeString(undefined, {
              hour: "numeric",
              minute: "2-digit",
            });

      return {
        label,
        count,
        bucketStart,
      };
    });
}

export function getEngagementTrends(
  snapshots: PostSnapshot[],
  limit: number = 5,
): EngagementTrend[] {
  if (snapshots.length < 2) {
    return [];
  }

  const snapshotsByPost = new Map<string, PostSnapshot[]>();

  snapshots.forEach((snap) => {
    const existing = snapshotsByPost.get(snap.post_id) ?? [];
    existing.push(snap);
    snapshotsByPost.set(snap.post_id, existing);
  });

  const trends: EngagementTrend[] = [];

  snapshotsByPost.forEach((postSnapshots, postId) => {
    if (postSnapshots.length < 2) {
      return;
    }

    postSnapshots.sort(
      (a, b) =>
        new Date(a.captured_at).getTime() - new Date(b.captured_at).getTime(),
    );

    const oldest = postSnapshots[0];
    const latest = postSnapshots[postSnapshots.length - 1];

    const scoreChange = latest.score - oldest.score;
    const commentsChange = latest.num_comments - oldest.num_comments;

    const hoursAgo = Math.round(
      (Date.now() - new Date(latest.captured_at).getTime()) / (1000 * 60 * 60),
    );

    trends.push({
      post_id: postId,
      title: latest.title,
      scoreChange,
      commentsChange,
      hoursAgo,
      latestScore: latest.score,
      latestComments: latest.num_comments,
    });
  });

  return trends
    .sort(
      (a, b) =>
        Math.abs(b.scoreChange + b.commentsChange) -
        Math.abs(a.scoreChange + a.commentsChange),
    )
    .slice(0, limit);
}

export function getUserKarmaTrendPoints(
  activities: UserActivity[],
): KarmaTrendPoint[] {
  if (activities.length === 0) {
    return [];
  }

  const bucketScores = new Map<string, number>();

  activities.forEach((activity) => {
    const createdAt = new Date(activity.created_at);
    if (Number.isNaN(createdAt.getTime())) {
      return;
    }

    createdAt.setHours(0, 0, 0, 0);
    const bucketStart = createdAt.toISOString();
    bucketScores.set(
      bucketStart,
      (bucketScores.get(bucketStart) ?? 0) + activity.score,
    );
  });

  return [...bucketScores.entries()]
    .sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime())
    .map(([bucketStart, karma]) => {
      const date = new Date(bucketStart);

      return {
        label: date.toLocaleDateString(undefined, {
          month: "short",
          day: "numeric",
        }),
        karma,
        bucketStart,
      };
    });
}

export function getUserActivityPatterns(
  activities: UserActivity[],
): ActivityPatternPoint[] {
  if (activities.length === 0) {
    return [];
  }

  const hourlyCounts = Array.from({ length: 24 }, () => 0);

  activities.forEach((activity) => {
    const createdAt = new Date(activity.created_at);
    if (Number.isNaN(createdAt.getTime())) {
      return;
    }

    hourlyCounts[createdAt.getUTCHours()] += 1;
  });

  return hourlyCounts.map((count, hour) => ({
    label: `${String(hour).padStart(2, "0")}:00 UTC`,
    count,
  }));
}

export function getFavoriteSubreddits(
  activities: UserActivity[],
  limit: number = 8,
): FavoriteSubreddit[] {
  if (activities.length === 0) {
    return [];
  }

  const bySubreddit = new Map<
    string,
    { activityCount: number; totalScore: number }
  >();

  activities.forEach((activity) => {
    const subredditName = activity.subreddit.trim();
    if (!subredditName) {
      return;
    }

    const current = bySubreddit.get(subredditName) ?? {
      activityCount: 0,
      totalScore: 0,
    };

    current.activityCount += 1;
    current.totalScore += activity.score;
    bySubreddit.set(subredditName, current);
  });

  return [...bySubreddit.entries()]
    .map(([name, values]) => ({
      name,
      activityCount: values.activityCount,
      totalScore: values.totalScore,
    }))
    .sort((a, b) => {
      if (b.activityCount === a.activityCount) {
        return b.totalScore - a.totalScore;
      }

      return b.activityCount - a.activityCount;
    })
    .slice(0, limit);
}
