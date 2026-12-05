"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const sections = [
  { id: "about", label: "About" },
  { id: "articles", label: "Articles" },
];

export default function HomeNav() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="mt-24" aria-label="Sections">
      <ul className="space-y-8">
        {sections.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`} className="group flex items-center gap-4">
              <span
                className={`h-px transition-all duration-300 ${
                  active === section.id
                    ? "w-24 bg-slate-200"
                    : "w-10 bg-slate-600 group-hover:w-24 group-hover:bg-slate-200"
                }`}
              />
              <span
                className={`font-mono text-xs uppercase tracking-[0.2em] transition ${
                  active === section.id
                    ? "text-slate-200"
                    : "text-slate-500 group-hover:text-slate-200"
                }`}
              >
                {section.label}
              </span>
            </a>
          </li>
        ))}
        <li>
          <Link href="/contact" className="group flex items-center gap-4">
            <span className="h-px w-10 bg-slate-600 transition-all duration-300 group-hover:w-24 group-hover:bg-slate-200" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500 transition group-hover:text-slate-200">
              Contact
            </span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
