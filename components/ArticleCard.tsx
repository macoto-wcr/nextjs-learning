"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import type { Post } from "@/lib/posts";

// 文章卡片：鼠标移动时把坐标写进 CSS 变量，光晕跟着鼠标走
export default function ArticleCard({ post }: { post: Post }) {
  function handleMouseMove(event: MouseEvent<HTMLAnchorElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--mouse-x",
      `${event.clientX - rect.left}px`
    );
    event.currentTarget.style.setProperty(
      "--mouse-y",
      `${event.clientY - rect.top}px`
    );
  }

  return (
    <Link
      href={`/blog/${post.slug}`}
      onMouseMove={handleMouseMove}
      className="group relative block overflow-hidden rounded-lg border border-transparent p-6 transition-all duration-300 hover:border-slate-700/60 hover:bg-card/60 hover:shadow-[0_0_50px_-20px_rgba(100,255,218,0.25)] sm:ml-4 lg:-mr-20"
    >
      {/* 跟随鼠标的光晕 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(100,255,218,0.07), transparent 40%)",
        }}
      />

      <div className="relative z-10 grid gap-2 sm:grid-cols-[144px_1fr] sm:gap-8">
        <p className="font-mono text-xs uppercase tracking-[0.1em] text-slate-500">
          {post.date}
        </p>

        <div>
          <h3 className="flex items-start gap-1.5 text-lg font-semibold text-slate-200 transition group-hover:text-accent">
            {post.title}
            <span
              aria-hidden="true"
              className="mt-1 text-sm transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-400">{post.summary}</p>

          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
              {post.tag}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
