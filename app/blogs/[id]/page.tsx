import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import { getBlogPostById } from "../../../lib/blogs";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = getBlogPostById(parseInt(id, 10));
  if (!post) return { title: "Post not found" };
  return {
    title: `${post.title} | Easy Premium Canned Food`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { id } = await params;
  const postId = parseInt(id, 10);
  const post = getBlogPostById(postId);

  if (!post) notFound();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="mx-auto w-full max-w-[1000px] py-12">
        <nav className="mb-10 text-[14px] text-zinc-500">
          <Link href="/blogs" className="hover:text-zinc-900">
            Blog
          </Link>
          <span className="mx-2">/</span>
          <span className="text-zinc-900">{post.title}</span>
        </nav>

        <article>
          <span className="mb-2 block text-[12px] font-medium uppercase tracking-wider text-zinc-400">
            {post.category}
          </span>
          <h1 className="mb-4 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
            {post.title}
          </h1>
          <time className="mb-8 block text-[14px] text-zinc-500">{post.date}</time>

          <div className="relative mb-10 aspect-video overflow-hidden rounded-xl bg-zinc-100">
            <Image
              src="/background.jpg"
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 720px"
            />
          </div>

          <div className="prose prose-zinc max-w-none">
            <p className="mb-6 text-[15px] leading-[1.8] text-zinc-600">
              {post.excerpt}
            </p>
            <p className="mb-6 text-[15px] leading-[1.8] text-zinc-600">
              Easy Premium Canned Food brings you convenience without compromise.
              Our products are crafted with quality ingredients and traditional
              recipes, ready to heat and serve whenever you need a wholesome
              meal.
            </p>
            <p className="mb-6 text-[15px] leading-[1.8] text-zinc-600">
              No fire needed, beauty unbroken—an Easy dish ready whenever you
              need it. Explore our range of curries, legumes, and vegetable
              dishes for every occasion.
            </p>
          </div>
        </article>

        <Link
          href="/blogs"
          className="mt-12 inline-block text-[14px] font-medium text-zinc-600 underline underline-offset-2 hover:text-zinc-900"
        >
          ← Back to blog
        </Link>
      </main>
    </div>
  );
}
