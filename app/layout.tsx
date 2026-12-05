import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import Sidebar from "@/components/Sidebar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "吴诚睿 | 前端开发",
    template: "%s | 吴诚睿",
  },
  description: "前端学习笔记、项目复盘，还有一些不务正业的随笔。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full bg-background font-sans text-foreground antialiased">
        <Sidebar />

        <div className="lg:pl-[280px]">
          <main className="mx-auto min-h-screen w-full max-w-4xl px-6 pb-24 pt-28 sm:px-12 lg:px-16 lg:pt-24">
            {children}
          </main>

          <footer className="mx-auto w-full max-w-4xl px-6 pb-10 text-center font-mono text-xs text-muted sm:px-12 lg:px-16">
            <a
              href="https://github.com/macoto-wcr"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-accent"
            >
              Built by 吴诚睿
            </a>
            <span className="mx-2 text-line">·</span>
            <Link href="/contact" className="transition hover:text-accent">
              联系我
            </Link>
          </footer>
        </div>

        {/* 右侧固定邮箱，竖排 */}
        <div className="fixed bottom-0 right-8 z-30 hidden flex-col items-center gap-6 xl:flex">
          <a
            href="mailto:1336530171@qq.com"
            className="font-mono text-xs tracking-[0.2em] text-muted transition hover:text-accent [writing-mode:vertical-rl]"
          >
            1336530171@qq.com
          </a>
          <span aria-hidden="true" className="h-24 w-px bg-muted" />
        </div>
      </body>
    </html>
  );
}
