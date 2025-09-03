import { readAbout } from "@/lib/content";
import { RenderMDX } from "@/lib/mdx";

export default function AboutPage() {
  const about = readAbout();
  if (!about) return <div className="prose dark:prose-invert">No about content yet.</div>;
  return (
    <article className="prose dark:prose-invert max-w-3xl">
      <RenderMDX source={about.content} />
    </article>
  );
}
