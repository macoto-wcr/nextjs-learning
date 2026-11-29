import Link from "next/link";
import type { Post } from "@/lib/posts";

// 一张文章卡片。只负责"把一篇文章画成一卡片"，不管数据从哪来。
export default function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block rounded-xl border border-zinc-200 p-6 transition hover:-translate-y-0.5 hover:border-blue-500 hover:shadow-sm"
    >
      <div className="flex items-center gap-3 text-xs text-zinc-400">
        <span className="rounded-full bg-zinc-100 px-2 py-0.5 font-medium text-zinc-500">
          {post.tag}
        </span>
        <time>{post.date}</time>
      </div>

      <h2 className="mt-3 text-lg font-semibold group-hover:text-blue-600">
        {post.title}
      </h2>

      <p className="mt-2 text-sm leading-6 text-zinc-500">{post.summary}</p>
    </Link>
  );
}
