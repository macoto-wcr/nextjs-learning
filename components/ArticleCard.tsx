"use client";
// 客户端组件：onMouseMove 和 DOM 的 style.setProperty 只能在浏览器里运行。

import Link from "next/link";
import type { MouseEvent } from "react";
import type { Post } from "@/lib/posts";

// 文章卡片：鼠标移动时把坐标写进 CSS 变量，光晕跟着鼠标走
export default function ArticleCard({ post }: { post: Post }) {
  // 鼠标在卡片上移动时触发
  function handleMouseMove(event: MouseEvent<HTMLAnchorElement>) {
    // currentTarget 是绑定事件的整个 <Link> 卡片；
    // getBoundingClientRect 拿到卡片在视口中的位置和大小。
    const rect = event.currentTarget.getBoundingClientRect();

    // clientX / clientY 是鼠标相对视口的位置；
    // 减去 rect.left / rect.top，就得到鼠标相对卡片左上角的坐标。
    // 写进 CSS 变量，后面的 radial-gradient 会读取它。
    event.currentTarget.style.setProperty(
      "--mouse-x",
      `${event.clientX - rect.left}px`
    );
    event.currentTarget.style.setProperty(
      "--mouse-y",
      `${event.clientY - rect.top}px`
    );
  }

  // 整张卡片是一个链接：
  // group 让子元素响应悬停；relative 给光晕定位；overflow-hidden 裁剪光晕。
  // hover 时出现边框、深色背景和淡青色阴影；sm:ml-4 / lg:-mr-20 控制左右位置。
  return (
    <Link
      href={`/blog/${post.slug}`}
      onMouseMove={handleMouseMove}
      className="group relative block overflow-hidden rounded-lg border border-transparent p-6 transition-all duration-300 hover:border-slate-700/60 hover:bg-card/60 hover:shadow-[0_0_50px_-20px_rgba(100,255,218,0.25)] sm:ml-4 lg:-mr-20"
    >
      {/* 跟随鼠标的光晕：
          absolute inset-0 铺满整张卡片；pointer-events-none 不挡点击；
          默认透明，鼠标悬停整张卡片时淡入。 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          // 径向渐变：600px 半径，圆心在鼠标位置，青色到 40% 处渐隐
          background:
            "radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(100,255,218,0.07), transparent 40%)",
        }}
      />

      {/* relative z-10：让文字盖在光晕上面；
          grid：左边日期 144px，右边内容自适应；手机上变成上下排列。 */}
      <div className="relative z-10 grid gap-2 sm:grid-cols-[144px_1fr] sm:gap-8">
        {/* 日期：等宽字体、小号、大写、灰色 */}
        <p className="font-mono text-xs uppercase tracking-[0.1em] text-slate-500">
          {post.date}
        </p>

        <div>
          {/* 标题：悬停整张卡片时变青色；箭头向右上移动 */}
          <h3 className="flex items-start gap-1.5 text-lg font-semibold text-slate-200 transition group-hover:text-accent">
            {post.title}
            <span
              aria-hidden="true"
              className="mt-1 text-sm transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </h3>

          {/* 摘要：小号、行高 1.5rem、灰蓝色 */}
          <p className="mt-2 text-sm leading-6 text-slate-400">{post.summary}</p>

          {/* 标签胶囊：10% 透明度的青色背景 + 青色文字 */}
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
