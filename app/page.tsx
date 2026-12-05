import Link from "next/link";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";

const techStack = [
  "React 19",
  "Next.js 16",
  "TypeScript",
  "Tailwind CSS",
  "Git",
  "Vercel",
];

export default async function Home() {
  const posts = await getAllPosts();

  return (
    <div>
      {/* 首屏 */}
      <section className="flex min-h-[80vh] flex-col justify-center">
        <p className="font-mono text-sm text-accent">Hi, my name is</p>
        <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
          吴诚睿.
        </h1>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-muted sm:text-4xl">
          我写前端，也记录学习过程。
        </h2>
        <p className="mt-6 max-w-xl text-base leading-7 text-muted">
          长江大学计算机科学与技术专业大三学生，专注于 React 与 Next.js。
          这里是我的学习笔记、项目复盘和一些随笔。
        </p>
        <Link
          href="/blog"
          className="mt-10 inline-flex w-fit items-center rounded border border-accent px-6 py-3 font-mono text-sm text-accent transition hover:bg-accent/10"
        >
          看看文章
        </Link>
      </section>

      {/* About：左侧导航 01 跳到这里 */}
      <section id="about" className="scroll-mt-24 py-24">
        <h2 className="flex items-center font-mono text-xl font-bold text-foreground">
          <span className="mr-3 text-accent">01.</span>
          About
          <span className="ml-4 h-px flex-1 bg-line" />
        </h2>

        <div className="mt-8 grid gap-10 md:grid-cols-[3fr_2fr]">
          <div className="space-y-4 text-sm leading-7 text-muted">
            <p>
              我是吴诚睿，长江大学计算机科学与技术专业大三学生，方向是 React
              与 Next.js。
            </p>
            <p>
              喜欢把想法做成能用的网页，也享受把复杂交互拆解成清晰代码的过程。
              这个站点用来记录前端学习笔记、项目复盘，以及一些不务正业的随笔。
            </p>
            <p>
              目前在学习 Next.js App Router、TypeScript 和 Tailwind CSS，
              也在准备前端开发实习。
            </p>
            <p>
              想聊前端、足球，或者有项目想合作，可以{" "}
              <Link href="/contact" className="text-accent hover:underline">
                联系我
              </Link>
              。
            </p>
          </div>

          <div>
            <p className="font-mono text-xs text-foreground">
              Currently working with
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2 font-mono text-xs text-muted">
              {techStack.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="text-accent">▹</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 最新文章：复用 /blog 同一个 PostCard */}
      <section className="py-24">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="flex flex-1 items-center font-mono text-xl font-bold text-foreground">
            <span className="mr-3 text-accent">02.</span>
            Latest Articles
            <span className="ml-4 h-px flex-1 bg-line" />
          </h2>
          <Link
            href="/blog"
            className="shrink-0 font-mono text-xs text-accent hover:underline"
          >
            全部 →
          </Link>
        </div>

        <div className="mt-8 grid gap-4">
          {posts.slice(0, 2).map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
