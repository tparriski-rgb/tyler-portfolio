import { listPosts } from "@/lib/content";

export default async function Blog() {
  const posts = await listPosts();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Blog</h1>
      <div className="space-y-4">
        {posts.map((p) => (
          <a key={p.slug} href={`/blog/${p.slug}`} className="block rounded-xl border p-4 hover:bg-zinc-50 dark:hover:bg-zinc-900">
            <div className="font-medium">{p.title}</div>
            <div className="text-sm text-zinc-600 dark:text-zinc-400">{p.tagline ?? p.summary}</div>
          </a>
        ))}
      </div>
    </div>
  );
}
