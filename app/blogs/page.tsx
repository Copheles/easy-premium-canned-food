import Link from "next/link";
import Navbar from "../components/Navbar";
import { BLOG_POSTS } from "../../lib/blogs";

export default function BlogsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="mx-auto w-full max-w-[1400px] py-16">
        <div className="flex gap-16 lg:flex-row">
          <div className="min-w-0 flex-1">
            <h1 className="mb-12 text-2xl font-semibold tracking-tight text-zinc-900">
              Blog
            </h1>

            <ul className="space-y-10">
              {BLOG_POSTS.map((post) => (
                <li key={post.id}>
                  <Link href={`/blogs/${post.id}`} className="group block">
                    <article className="border-b border-zinc-200 pb-10">
                      <span className="mb-2 block text-[12px] font-medium uppercase tracking-wider text-zinc-400">
                        {post.category}
                      </span>
                      <h2 className="mb-2 text-xl font-semibold tracking-tight text-zinc-900 transition-colors group-hover:text-zinc-600">
                        {post.title}
                      </h2>
                      <p className="mb-3 text-[15px] leading-relaxed text-zinc-600">
                        {post.excerpt}
                      </p>
                      <time className="text-[13px] text-zinc-500">
                        {post.date}
                      </time>
                    </article>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <aside className="hidden w-[280px] shrink-0 lg:block">
            <div className="sticky top-24 space-y-10">
              <div>
                <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Categories
                </h3>
                <ul className="space-y-2 text-[14px]">
                  <li>
                    <Link
                      href="/blogs"
                      className="text-zinc-600 hover:text-zinc-900"
                    >
                      Tips
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/blogs"
                      className="text-zinc-600 hover:text-zinc-900"
                    >
                      Recipes
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/blogs"
                      className="text-zinc-600 hover:text-zinc-900"
                    >
                      Behind the scenes
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/blogs"
                      className="text-zinc-600 hover:text-zinc-900"
                    >
                      Quality
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/blogs"
                      className="text-zinc-600 hover:text-zinc-900"
                    >
                      Lifestyle
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Recent posts
                </h3>
                <ul className="space-y-3 text-[14px]">
                  {BLOG_POSTS.slice(0, 4).map((post) => (
                    <li key={post.id}>
                      <Link
                        href={`/blogs/${post.id}`}
                        className="text-zinc-600 hover:text-zinc-900"
                      >
                        {post.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Follow us
                </h3>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14px] text-zinc-600 hover:text-zinc-900"
                >
                  Facebook
                </a>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
