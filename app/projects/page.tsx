import { listProjects } from "@/lib/content";

export default async function Projects() {
  const items = await listProjects();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Projects</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((p) => (
          <a key={p.slug} href={`/projects/${p.slug}`} className="rounded-xl border p-4 hover:bg-zinc-50 dark:hover:bg-zinc-900">
            <div className="font-medium">{p.title}</div>
            <div className="text-sm text-zinc-600 dark:text-zinc-400">{p.summary}</div>
          </a>
        ))}
      </div>
    </div>
  );
}
