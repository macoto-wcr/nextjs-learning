import Link from "next/link";

export default function Contact() {
  return (
    <div className="mx-auto max-w-3xl py-12 lg:py-24">
      <Link
        href="/"
        className="font-mono text-xs uppercase tracking-[0.2em] text-accent transition hover:underline"
      >
        ← Home
      </Link>

      <h1 className="mt-8 text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
        Contact
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
        Want to talk frontend, football, or collaborate on a project? Reach out
        anytime.
      </p>

      <div className="mt-10 grid gap-3 sm:grid-cols-2">
        {/* Email */}
        <a
          href="mailto:1336530171@qq.com"
          className="group flex items-center gap-4 rounded-lg border border-line bg-card/60 p-5 transition hover:-translate-y-0.5 hover:border-accent/40 hover:bg-card"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-background text-xl">
            📮
          </span>
          <span className="min-w-0">
            <span className="block font-mono text-xs text-muted">Email</span>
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
    </div>
  );
}
