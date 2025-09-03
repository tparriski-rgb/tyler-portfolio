import path from "node:path";
import fs from "node:fs";
import matter from "gray-matter";
import { RenderMDX } from "@/lib/mdx";

export default function PostPage({ params }: { params: { slug: string } }) {
  const file = path.join(process.cwd(), "content", "blog", `${params.slug}.mdx`);
  if (!fs.existsSync(file)) return <div className="prose dark:prose-invert">Not found.</div>;
  const raw = fs.readFileSync(file, "utf8");
  const { content, data } = matter(raw);
  return (
    <article className="prose dark:prose-invert max-w-3xl">
      <h1>{data.title ?? params.slug}</h1>
      <RenderMDX source={content} />
    </article>
  );
}
