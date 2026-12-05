import Link from "next/link";

export default function Contact() {
  return (
    <div className="py-12">
      <p className="font-mono text-sm text-accent">Contact</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground">
        联系我
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
        想聊前端、足球，或者有项目想合作，随时找我。一般当天回复。
      </p>

      <div className="mt-10 grid gap-3 sm:grid-cols-2">
        {/* 邮箱 */}
        <a
          href="mailto:1336530171@qq.com"
          className="group flex items-center gap-4 rounded-lg border border-line bg-card/60 p-5 transition hover:-translate-y-0.5 hover:border-accent/40 hover:bg-card"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-background text-xl">
            📮
          </span>
          <span className="min-w-0">
            <span className="block font-mono text-xs text-muted">邮箱</span>
            <span className="block truncate text-sm font-medium text-foreground transition group-hover:text-accent">
              1336530171@qq.com
            </span>
          </span>
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/macoto-wcr"
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-4 rounded-lg border border-line bg-card/60 p-5 transition hover:-translate-y-0.5 hover:border-accent/40 hover:bg-card"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-background text-xl">
            💻
          </span>
          <span className="min-w-0">
            <span className="block font-mono text-xs text-muted">GitHub</span>
            <span className="block truncate text-sm font-medium text-foreground transition group-hover:text-accent">
              github.com/macoto-wcr
            </span>
          </span>
        </a>
      </div>

      <Link
        href="/"
        className="mt-12 inline-block font-mono text-xs text-accent transition hover:underline"
      >
        ← 回首页
      </Link>
    </div>
  );
}
