import { listInspired, listPosts, listProjects } from "@/lib/content";

export default async function Home() {
  const [inspired, posts, projects] = await Promise.all([listInspired(), listPosts(), listProjects()]);

  return (
    <div className="space-y-12">
      {/* Tagline + CTA */}
      <section className="text-center space-y-6">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
          Driven by curiosity. Defined by resilience. Focused on what’s next.
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          Personal brand hub: projects, ideas, and an honest blog about building forward.
        </p>
        <div>
          <a href="/about" className="inline-block rounded-xl border px-5 py-3 text-sm font-medium">
            My Story
          </a>
        </div>
      </section>

      {/* Inspired By */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Inspired By</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">Voices, books, and ideas that keep me moving.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {inspired.map((i: any) => (
            <a key={i.slug} className="rounded-xl border p-4" href={i.url} target="_blank">
              <div className="font-medium">{i.title}</div>
              <div className="text-sm text-zinc-600 dark:text-zinc-400">{i.summary}</div>
            </a>
          ))}
        </div>
      </section>

      {/* Latest Project & Post */}
      <section className="grid md:grid-cols-2 gap-6">
        <div className="rounded-xl border p-5">
          <h3 className="font-semibold mb-2">Latest Project</h3>
          {projects[0] ? (
            <a href={`/projects/${projects[0].slug}`} className="block">
              <div className="text-lg font-medium">{projects[0].title}</div>
              <div className="text-sm text-zinc-600 dark:text-zinc-400">{projects[0].summary}</div>
            </a>
          ) : <div className="text-sm text-zinc-500">No projects yet.</div>}
        </div>
        <div className="rounded-xl border p-5">
          <h3 className="font-semibold mb-2">Latest Post</h3>
          {posts[0] ? (
            <a href={`/blog/${posts[0].slug}`} className="block">
              <div className="text-lg font-medium">{posts[0].title}</div>
              <div className="text-sm text-zinc-600 dark:text-zinc-400">{posts[0].tagline ?? posts[0].summary}</div>
            </a>
          ) : <div className="text-sm text-zinc-500">No posts yet.</div>}
        </div>
      </section>
    </div>
  );
}
