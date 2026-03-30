import type { PostRow } from "@/types";

type PostsTableProps = {
  posts: PostRow[];
};

const numberFormat = new Intl.NumberFormat();

export default function PostsTable({ posts }: Readonly<PostsTableProps>) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold text-[#1a1a1b]">
        Top Posts by Score
      </h2>
      <div className="overflow-x-auto rounded-2xl border border-[#ccc] bg-white shadow-[0_4px_14px_rgba(26,26,27,0.06)]">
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
            {posts.map((post) => (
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
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
