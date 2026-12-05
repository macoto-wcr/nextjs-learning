import type { Metadata } from "next";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";

// 这一页自己的 SEO 信息，会覆盖 layout 里的默认值
export const metadata: Metadata = {
  title: "文章",
  description: "前端学习笔记、项目复盘，还有一些不务正业的随笔。",
};

export default async function BlogPage() {
  // 直接在页面里 await 读数据。这段代码在服务器上跑，不会发到浏览器。
  const posts = await getAllPosts();

  return (
    <div className="py-12">
      <p className="font-mono text-sm text-accent">02. Article</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        文章
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
        共 {posts.length} 篇。都是学习路上记下来的。
      </p>

      <div className="mt-10 grid gap-4">
        {posts.map((post) => (
          // 复用同一个卡片组件，只把数据换掉
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
