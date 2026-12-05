import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPost } from "@/lib/posts";

type Props = {
  params: Promise<{ slug: string }>;
};

// 这页必须先拿到 slug 才能渲染，允许它等参数（关掉开发模式的性能提示）
export const instant = false;

// 构建时告诉 Next：这些 slug 都要提前生成静态页面
export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

// 每篇文章自己的 SEO 信息
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) return { title: "文章不存在" };

  return {
    title: post.title,
    description: post.summary,
  };
}

export default async function PostPage({ params }: Props) {
  // params 是个 Promise，要先 await 才能拿到 slug
  const { slug } = await params;
  const post = await getPost(slug);

  // 没有这篇文章 → 直接显示 404 页面
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl py-12 lg:py-24">
      <header className="relative mt-10 border-b border-line pb-8">
        <Link
          href="/blog"
          className="inline-block font-mono text-xs tracking-[0.2em] text-accent transition hover:underline sm:absolute sm:right-0 sm:top-[18px]"
        >
          ← Articles
        </Link>

        <p className="mt-8 font-mono text-xs text-accent sm:mt-0">
          {post.tag} <span className="text-muted">/</span> {post.date}
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:mt-5 sm:text-4xl">
          {post.title}
        </h1>
      </header>

      {/* 这是我们自己生成的 HTML（不是用户输入的），所以可以安全插入 */}
      <div
        className="post-body mt-10"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />
    </article>
  );
}
