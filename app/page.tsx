import Link from "next/link";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";

export default async function Home() {
  const posts = await getAllPosts();

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">
        你好，我是 吴诚睿
      </h1>
      

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link
          href="/about"
          className="rounded-xl border border-zinc-200 p-6 transition hover:border-blue-500 hover:shadow-sm"
        >
          <h2 className="font-semibold">关于我 →</h2>
          <p className="mt-2 text-sm text-zinc-500">
            用文件夹 app/about/page.tsx 生成
          </p>
        </Link>

        <Link
          href="/contact"
          className="rounded-xl border border-zinc-200 p-6 transition hover:border-blue-500 hover:shadow-sm"
        >
          <h2 className="font-semibold">联系我 →</h2>
          <p className="mt-2 text-sm text-zinc-500">
            用文件夹 app/contact/page.tsx 生成
          </p>
        </Link>
      </div>

      {/* 最新文章：复用 /blog 页面同一个 PostCard 组件 */}
      <section className="mt-14">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl font-semibold">最新文章</h2>
          <Link href="/blog" className="text-sm text-blue-600 hover:underline">
            全部 →
          </Link>
        </div>

        <div className="mt-4 grid gap-4">
          {posts.slice(0, 2).map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
