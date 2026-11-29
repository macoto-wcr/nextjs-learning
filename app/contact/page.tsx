import Link from "next/link";

export default function Contact() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">联系我</h1>
      <p className="mt-4 text-zinc-600 leading-7">
        想聊前端、足球，或者有项目想合作，随时找我。一般当天回复。
      </p>

      <div className="mt-10 grid gap-3 sm:grid-cols-2">
        {/* 邮箱 */}
        <a
          href="mailto:1336530171@qq.com"
          className="group flex items-center gap-4 rounded-xl border border-zinc-200 p-5 transition hover:-translate-y-0.5 hover:border-blue-500 hover:shadow-sm"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-xl">
            📮
          </span>
          <span className="min-w-0">
            <span className="block text-xs text-zinc-400">邮箱</span>
            <span className="block truncate text-sm font-medium group-hover:text-blue-600">
              1336530171@qq.com
            </span>
          </span>
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/macoto-wcr"
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-4 rounded-xl border border-zinc-200 p-5 transition hover:-translate-y-0.5 hover:border-blue-500 hover:shadow-sm"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-xl">
            💻
          </span>
          <span className="min-w-0">
            <span className="block text-xs text-zinc-400">GitHub</span>
            <span className="block truncate text-sm font-medium group-hover:text-blue-600">
              github.com/macoto-wcr
            </span>
          </span>
        </a>

      </div>

      <Link
        href="/"
        className="mt-12 inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50"
      >
        ← 回首页
      </Link>
    </div>
  );
}
