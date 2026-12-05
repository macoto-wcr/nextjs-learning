import Link from "next/link";

export default function About() {
  return (
    <div className="mx-auto max-w-3xl py-12 lg:py-24">
      <Link
        href="/"
        className="font-mono text-xs uppercase tracking-[0.2em] text-accent transition hover:underline"
      >
        ← Home
      </Link>

      <h1 className="mt-8 text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
        About
      </h1>
      <p className="mt-6 max-w-xl text-base leading-7 text-slate-400">
        I&apos;m Eric Wu, a frontend developer focused on React and Next.js.
        I&apos;m currently a junior at Yangtze University, based in Wuhan,
        China.
      </p>
    </div>
  );
}
