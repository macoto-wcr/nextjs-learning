import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "我的第一个 Next.js 网站",
  description: "阶段七第一课练习",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        {/* 导航栏：放在 layout 里，所有页面共用 */}
        <header className="border-b border-zinc-200">
          <nav className="mx-auto flex max-w-3xl gap-8 px-6 py-4 text-sm">
            <Link href="/" className="font-semibold hover:text-blue-600">
              首页
            </Link>
            <Link href="/blog" className="font-semibold hover:text-blue-600">
              文章
            </Link>
            <Link href="/about" className="font-semibold hover:text-blue-600">
              关于
            </Link>
            <Link href="/contact" className="font-semibold hover:text-blue-600">
              联系
            </Link>
          </nav>
        </header>

        {/* children = 当前网址的 page.tsx */}
        <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
          {children}
        </main>

        <footer className="border-t border-zinc-200 px-6 py-4 text-center text-sm text-zinc-400">
          © 2026 我的练习站
        </footer>
      </body>
    </html>
  );
}
