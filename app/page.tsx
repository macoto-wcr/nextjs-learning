import Link from "next/link";
import HomeNav from "@/components/HomeNav";
import { getAllPosts } from "@/lib/posts";

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.67.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export default async function Home() {
  const posts = await getAllPosts();

  return (
    <div className="lg:grid lg:grid-cols-[1fr_1.4fr] lg:gap-16">
      {/* 左侧：名字、简介、导航、社交 */}
      <header className="py-12 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:py-40">
        <div>
          <h1 className="text-5xl font-bold tracking-tight text-slate-200 sm:text-6xl">
            Eric Wu
          </h1>
          <h2 className="mt-3 text-xl font-medium text-accent">
            Frontend Engineer
          </h2>
          <p className="mt-4 max-w-xs text-base leading-7 text-muted">
            I build accessible, pixel-perfect experiences for the web.
          </p>

          <HomeNav />
        </div>

        <ul className="mt-12 flex items-center gap-5 lg:mt-0">
          <li>
            <a
              href="https://github.com/macoto-wcr"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-muted transition hover:-translate-y-0.5 hover:text-accent"
            >
              <GitHubIcon />
            </a>
          </li>
        </ul>
      </header>

      {/* 右侧：About 文案 + 文章列表 */}
      <div className="pb-16 lg:py-40 lg:pr-20">
        <section id="about" className="scroll-mt-12">
          <div className="space-y-6 text-base leading-7 text-slate-300">
            <p>
              Hi there! I&apos;m Brittany, and I like building things. I&apos;m
              a frontend engineer with expertise in crafting accessible,
              pixel-perfect user interfaces. I take pride in creating
              thoughtful, inclusive products and have a sharp eye for the
              little details that separate a good product from an exceptional
              one. I enjoy working most at the intersection of design and
              engineering, where great user experience meets clean, scalable
              code.
            </p>

            <p>
              Currently, I&apos;m a Senior Frontend Engineer at{" "}
              <strong className="font-medium text-slate-100">Klaviyo</strong>,
              where I work on our design system and help build new products,
              like{" "}
              <strong className="font-medium text-slate-100">Composer</strong>.
              I lead engineering efforts across our component library and
              frontend platform, partnering closely with designers and
              engineers to ensure accessibility is built into the foundation
              of everything we ship.
            </p>

            <p>
              In my spare time, you can usually find me climbing, playing
              tennis, hanging out with my wife and two cats, or running around
              Hyrule searching for{" "}
              <strong className="font-medium text-slate-100">
                Korok seeds
              </strong>
              .
            </p>
          </div>
        </section>

        <section id="articles" className="mt-48 scroll-mt-12 sm:pl-10">
          <div className="space-y-24">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group grid gap-2 sm:grid-cols-[140px_1fr] sm:gap-8"
              >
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

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {post.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="rounded-full bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
                      {post.tag}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
