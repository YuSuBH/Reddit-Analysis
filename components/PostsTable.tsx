import type { PostRow } from "@/types";

type PostsTableProps = {
  posts: PostRow[];
};

const numberFormat = new Intl.NumberFormat();

export default function PostsTable({ posts }: Readonly<PostsTableProps>) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold text-zinc-900">
        Top Posts by Score
      </h2>
      <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-zinc-200 text-sm">
          <thead className="bg-zinc-50 text-left text-xs uppercase tracking-[0.12em] text-zinc-600">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3 text-right">Upvotes</th>
              <th className="px-4 py-3 text-right">Comments</th>
              <th className="px-4 py-3">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 text-zinc-700">
            {posts.map((post) => (
              <tr key={post.id}>
                <td className="max-w-md px-4 py-3">
                  <p className="line-clamp-2 text-zinc-900">{post.title}</p>
                </td>
                <td className="px-4 py-3 text-right font-medium text-zinc-900">
                  {numberFormat.format(post.score)}
                </td>
                <td className="px-4 py-3 text-right">
                  {numberFormat.format(post.num_comments)}
                </td>
                <td className="px-4 py-3 text-xs text-zinc-500">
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
