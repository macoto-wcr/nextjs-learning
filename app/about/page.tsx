import Link from "next/link";

export default function About() {
  return (
    <div className="py-12">
      <p className="font-mono text-sm text-accent">01. About</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground">
        关于我
      </h1>
      <p className="mt-6 max-w-xl text-sm leading-7 text-muted">
        吴诚睿，热爱编程。
      </p>

      <Link
        href="/"
        className="mt-10 inline-block font-mono text-xs text-accent transition hover:underline"
      >
        ← 回首页
      </Link>
    </div>
  );
}
