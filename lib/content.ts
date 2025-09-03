import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type Post = { title: string; slug: string; summary?: string; tagline?: string; date?: string; tags?: string[] };
export type Project = { title: string; slug: string; summary?: string; status?: string; date?: string; tags?: string[] };

const ROOT = process.cwd();
const BLOG_DIR = path.join(ROOT, "content", "blog");
const PROJECTS_DIR = path.join(ROOT, "content", "projects");
const INSPIRED_DIR = path.join(ROOT, "content", "inspired");
const ABOUT_FILE = path.join(ROOT, "content", "about.mdx");

export function loadDir<T>(dir: string): T[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(f => f.endsWith(".mdx"))
    .map(file => {
      const filePath = path.join(dir, file);
      const raw = fs.readFileSync(filePath, "utf8");
      const { data } = matter(raw);
      return { ...data, slug: file.replace(/\.mdx$/, "") } as T;
    })
    .sort((a: any, b: any) => (b.date?.localeCompare?.(a.date ?? "") ?? 0));
}

export function readMdxFile(filePath: string): { content: string; data: any } | null {
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const { content, data } = matter(raw);
  return { content, data };
}

export async function listPosts() { return loadDir<Post>(BLOG_DIR); }
export async function listProjects() { return loadDir<Project>(PROJECTS_DIR); }
export async function listInspired() { return loadDir<any>(INSPIRED_DIR); }
export function readAbout() { return readMdxFile(ABOUT_FILE); }
