import Link from "next/link";
import type { Post } from "@/lib/posts";

// 一张文章卡片。只负责"把一篇文章画成一卡片"，不管数据从哪来。
export default function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block rounded-lg border border-line bg-card/60 p-6 transition hover:-translate-y-1 hover:border-accent/40 hover:bg-card"
    >
      <div className="flex items-center gap-3 font-mono text-xs text-muted">
        <time>{post.date}</time>
        <span className="text-accent">#{post.tag}</span>
      </div>

      <h2 className="mt-3 text-lg font-semibold text-foreground transition group-hover:text-accent">
        {post.title}
      </h2>

      <p className="mt-2 text-sm leading-6 text-muted">{post.summary}</p>
    </Link>
  );
}
