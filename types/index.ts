export type RedditPost = {
  id: string;
  title: string;
  score: number;
  num_comments: number;
  created_utc: number;
  author: string;
};

export type PostRow = {
  id: string;
  subreddit: string;
  title: string;
  score: number;
  num_comments: number;
  created_at: string;
  fetched_at: string;
};

export type BasicStats = {
  totalPosts: number;
  averageUpvotes: number;
  averageComments: number;
};

export type TrendPoint = {
  label: string;
  count: number;
  bucketStart: string;
};

export type CacheSource = "cache" | "reddit";

export type SubredditDataResult = {
  subreddit: string;
  posts: PostRow[];
  source: CacheSource;
  warning?: string;
};
