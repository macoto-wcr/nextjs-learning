"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// 左边导航只有两项：About 是首页的介绍区块，Article 跳到文章列表
const navItems = [
  { number: "01.", label: "About", href: "/#about" },
  { number: "02.", label: "Article", href: "/blog" },
];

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

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // 切页面时自动收起移动端菜单
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // 菜单打开时锁住页面滚动
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/blog" ? pathname.startsWith("/blog") : pathname === "/";

  return (
    <>
      {/* 桌面端：固定左侧栏 */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[280px] flex-col justify-between px-10 py-12 lg:flex">
        <div>
          <Link href="/" className="group block">
            <span className="font-mono text-xs tracking-[0.2em] text-accent">
              ERIC WU
            </span>
            <span className="mt-3 block text-2xl font-bold tracking-tight text-foreground">
              吴诚睿
            </span>
            <span className="mt-1 block text-sm text-muted">
              Frontend Developer
            </span>
          </Link>

          <nav className="mt-16" aria-label="主导航">
            <ol className="space-y-5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`group flex items-center gap-3 font-mono text-xs transition ${
                      isActive(item.href)
                        ? "text-foreground"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    <span className="text-accent">{item.number}</span>
                    <span className="h-px w-8 bg-muted transition-all group-hover:w-14 group-hover:bg-foreground" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        {/* 只有 GitHub 一个联系方式，居中放 */}
        <div className="flex justify-center">
          <a
            href="https://github.com/macoto-wcr"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-muted transition hover:-translate-y-0.5 hover:text-accent"
          >
            <GitHubIcon />
          </a>
        </div>
      </aside>

      {/* 移动端：顶部栏 + 全屏菜单 */}
      <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between border-b border-line/60 bg-background/85 px-6 backdrop-blur lg:hidden">
        <Link
          href="/"
          className="font-mono text-xs tracking-[0.2em] text-accent"
        >
          ERIC WU
        </Link>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "关闭菜单" : "打开菜单"}
          className="text-accent"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            aria-hidden="true"
            className="h-6 w-6"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-background/95 backdrop-blur transition-opacity duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav
          className="flex h-full flex-col items-center justify-center gap-8"
          aria-label="移动端导航"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="font-mono text-sm text-foreground"
            >
              <span className="mr-3 text-accent">{item.number}</span>
              {item.label}
            </Link>
          ))}

          <a
            href="https://github.com/macoto-wcr"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="mt-4 text-muted transition hover:text-accent"
          >
            <GitHubIcon />
          </a>
        </nav>
      </div>
    </>
  );
}
