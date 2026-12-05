import type { Metadata } from "next";
import Link from "next/link";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Articles",
  description:
    "Notes on frontend, projects, and everything in between.",
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <div className="mx-auto max-w-3xl py-12 lg:py-24">
      <div className="relative">
        <Link
          href="/"
          className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-accent transition hover:underline sm:absolute sm:right-0 sm:top-12"
        >
          ← Home
        </Link>

        <h1 className="mt-8 text-4xl font-bold tracking-tight text-slate-200 sm:mt-0 sm:text-5xl">
          Articles
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
          A collection of notes on frontend, projects, and everything in between.
        </p>
      </div>

      <div className="mt-10 grid gap-4">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
