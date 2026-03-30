"use client";

import { useMemo, useState } from "react";

import type { PostRow } from "@/types";

type PostsTableProps = {
  posts: PostRow[];
};

type SortKey = "score" | "num_comments" | "created_at";
type SortOrder = "asc" | "desc";

const numberFormat = new Intl.NumberFormat();

function toPositiveInt(value: string): number {
  const parsed = Number.parseInt(value, 10);
  if (Number.isNaN(parsed) || parsed < 0) {
    return 0;
  }

  return parsed;
}

export default function PostsTable({ posts }: Readonly<PostsTableProps>) {
  const [sortBy, setSortBy] = useState<SortKey>("score");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [minScoreInput, setMinScoreInput] = useState("0");
  const [minCommentsInput, setMinCommentsInput] = useState("0");

  const minScore = toPositiveInt(minScoreInput);
  const minComments = toPositiveInt(minCommentsInput);

  const visiblePosts = useMemo(() => {
    const filtered = posts.filter(
      (post) => post.score >= minScore && post.num_comments >= minComments,
    );

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === "created_at") {
        return (
          new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        );
      }

      return a[sortBy] - b[sortBy];
    });

    if (sortOrder === "desc") {
      sorted.reverse();
    }

    return sorted;
  }, [posts, minScore, minComments, sortBy, sortOrder]);

  return (
    <section className="space-y-3">
      <div className="motion-enter flex flex-col gap-3 rounded-2xl border border-[#d9e0e8] bg-[#f7f9fb] p-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#1a1a1b]">
            Posts Analytics Table
          </h2>
          <p className="text-xs text-[#6b6f74]">
            Showing {visiblePosts.length} of {posts.length} posts
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-4">
          <label className="flex flex-col gap-1 text-xs font-medium text-[#4f5255]">
            Sort By
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortKey)}
              className="soft-ring h-9 rounded-lg border border-[#c5cfd9] bg-white px-2 text-sm text-[#1a1a1b]"
            >
              <option value="score">Upvotes</option>
              <option value="num_comments">Comments</option>
              <option value="created_at">Created Time</option>
            </select>
          </label>

          <label className="flex flex-col gap-1 text-xs font-medium text-[#4f5255]">
            Order
            <select
              value={sortOrder}
              onChange={(event) =>
                setSortOrder(event.target.value as SortOrder)
              }
              className="soft-ring h-9 rounded-lg border border-[#c5cfd9] bg-white px-2 text-sm text-[#1a1a1b]"
            >
              <option value="desc">Descending</option>
              <option value="asc">Ascending</option>
            </select>
          </label>

          <label className="flex flex-col gap-1 text-xs font-medium text-[#4f5255]">
            Min Score
            <input
              type="number"
              min={0}
              value={minScoreInput}
              onChange={(event) => setMinScoreInput(event.target.value)}
              className="soft-ring h-9 rounded-lg border border-[#c5cfd9] bg-white px-2 text-sm text-[#1a1a1b]"
            />
          </label>

          <label className="flex flex-col gap-1 text-xs font-medium text-[#4f5255]">
            Min Comments
            <input
              type="number"
              min={0}
              value={minCommentsInput}
              onChange={(event) => setMinCommentsInput(event.target.value)}
              className="soft-ring h-9 rounded-lg border border-[#c5cfd9] bg-white px-2 text-sm text-[#1a1a1b]"
            />
          </label>
        </div>
      </div>

      <div
        className="panel motion-enter overflow-x-auto rounded-2xl"
        style={{ animationDelay: "70ms" }}
      >
        <table className="min-w-full divide-y divide-[#e4e6eb] text-sm">
          <thead className="bg-[#f8f9fa] text-left text-xs uppercase tracking-[0.12em] text-[#6b6f74]">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3 text-right">Upvotes</th>
              <th className="px-4 py-3 text-right">Comments</th>
              <th className="px-4 py-3">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f0f1f2] text-[#4f5255]">
            {visiblePosts.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-8 text-center text-sm text-[#6b6f74]"
                >
                  No posts match the current filter settings.
                </td>
              </tr>
            ) : (
              visiblePosts.map((post) => (
                <tr key={post.id} className="transition hover:bg-[#fafafa]">
                  <td className="max-w-md px-4 py-3">
                    <p className="line-clamp-2 text-[#1a1a1b]">{post.title}</p>
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-[#ff4500]">
                    {numberFormat.format(post.score)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {numberFormat.format(post.num_comments)}
                  </td>
                  <td className="px-4 py-3 text-xs text-[#6b6f74]">
                    {new Date(post.created_at).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
