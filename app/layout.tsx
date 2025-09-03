import "./../styles/globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Tyler | Portfolio",
  description: "Driven by curiosity. Defined by resilience. Focused on what’s next."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <header className="border-b border-zinc-200/60 dark:border-zinc-800">
          <nav className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
            <a href="/" className="font-semibold tracking-tight">Tyler</a>
            <div className="flex gap-5 text-sm">
              <a href="/about" className="hover:underline">About</a>
              <a href="/projects" className="hover:underline">Projects</a>
              <a href="/blog" className="hover:underline">Blog</a>
              <a href="/contact" className="hover:underline">Contact</a>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-10">{children}</main>
        <footer className="mt-16 border-t border-zinc-200/60 dark:border-zinc-800">
          <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-zinc-500">
            © {new Date().getFullYear()} Tyler — Built with Next.js
          </div>
        </footer>
      </body>
    </html>
  );
}
