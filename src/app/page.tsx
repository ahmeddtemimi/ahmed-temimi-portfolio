"use client";

import { useEffect, useState } from "react";
import { dict, projects, type Lang } from "@/lib/content";

const EMAIL = "ahmeddtemimi@gmail.com";
const LINKEDIN = "https://linkedin.com/in/ahmed-temimi";
const GITHUB = "https://github.com/ahmeddtemimi";

function SectionTitle({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <h2 className="mb-8 flex items-baseline gap-3 text-2xl font-bold tracking-tight sm:text-3xl">
      <span className="font-mono text-sm font-medium text-teal-600 dark:text-teal-400">{index}</span>
      {children}
      <span className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
    </h2>
  );
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [dark, setDark] = useState(false);
  const t = dict[lang];

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    const saved = localStorage.getItem("lang");
    if (saved === "fr" || saved === "en") setLang(saved);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const toggleLang = () => {
    const next: Lang = lang === "en" ? "fr" : "en";
    setLang(next);
    localStorage.setItem("lang", next);
    document.documentElement.lang = next;
  };

  const navItems = [
    ["#about", t.nav.about],
    ["#skills", t.nav.skills],
    ["#projects", t.nav.projects],
    ["#experience", t.nav.experience],
    ["#contact", t.nav.contact],
  ] as const;

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      {/* Header */}
      <header className="sticky top-0 z-10 -mx-5 border-b border-stone-200/70 bg-stone-50/85 px-5 backdrop-blur sm:-mx-8 sm:px-8 dark:border-stone-800/70 dark:bg-stone-950/85">
        <div className="flex h-16 items-center justify-between">
          <a href="#top" className="font-mono text-sm font-bold tracking-tight">
            ahmed<span className="text-teal-600 dark:text-teal-400">.</span>temimi
          </a>
          <nav className="hidden items-center gap-6 text-sm text-stone-600 md:flex dark:text-stone-400">
            {navItems.map(([href, label]) => (
              <a key={href} href={href} className="transition hover:text-teal-700 dark:hover:text-teal-300">
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleLang}
              className="rounded-full border border-stone-300 px-3 py-1.5 font-mono text-xs font-semibold transition hover:border-teal-600 hover:text-teal-700 dark:border-stone-700 dark:hover:border-teal-400 dark:hover:text-teal-300"
              aria-label="Toggle language / Changer de langue"
            >
              {lang === "en" ? "FR" : "EN"}
            </button>
            <button
              onClick={toggleTheme}
              className="rounded-full border border-stone-300 px-3 py-1.5 text-xs transition hover:border-teal-600 dark:border-stone-700 dark:hover:border-teal-400"
              aria-label="Toggle dark mode"
            >
              {dark ? "☀" : "☾"}
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="py-16 sm:py-24">
        <p className="font-mono text-sm text-teal-700 dark:text-teal-400">{t.heroKicker}</p>
        <h1 className="mt-4 text-5xl font-extrabold tracking-tight sm:text-7xl">
          Ahmed Temimi
        </h1>
        <p className="mt-5 text-xl font-semibold text-stone-700 sm:text-2xl dark:text-stone-300">
          {t.heroRole}
          <span className="mx-2 text-teal-600 dark:text-teal-400">+</span>
          {t.heroRole2}
        </p>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
          {t.heroTagline}
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="rounded-full bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            {t.heroCtaProjects}
          </a>
          <a
            href="#contact"
            className="rounded-full border border-stone-300 px-6 py-3 text-sm font-semibold transition hover:border-teal-600 hover:text-teal-700 dark:border-stone-700 dark:hover:border-teal-400 dark:hover:text-teal-300"
          >
            {t.heroCtaContact}
          </a>
        </div>
        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 sm:grid-cols-4 dark:border-stone-800 dark:bg-stone-800">
          {t.stats.map((s) => (
            <div key={s.label} className="bg-white p-5 dark:bg-stone-900">
              <dt className="order-2 mt-1 block text-xs leading-snug text-stone-500 dark:text-stone-400">{s.label}</dt>
              <dd className="text-3xl font-extrabold tracking-tight text-teal-700 dark:text-teal-400">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-24 py-10">
        <SectionTitle index="01">{t.aboutTitle}</SectionTitle>
        <div className="max-w-3xl space-y-4 leading-relaxed text-stone-600 dark:text-stone-400">
          {t.aboutBody.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="scroll-mt-24 py-10">
        <SectionTitle index="02">{t.skillsTitle}</SectionTitle>
        <div className="grid gap-5 sm:grid-cols-3">
          {t.skillGroups.map((g) => (
            <div key={g.title} className="rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900">
              <h3 className="font-mono text-sm font-bold tracking-wide text-teal-700 uppercase dark:text-teal-400">{g.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-stone-600 dark:text-stone-400">
                {g.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-teal-600 dark:text-teal-400">▸</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="scroll-mt-24 py-10">
        <SectionTitle index="03">{t.projectsTitle}</SectionTitle>
        <p className="mb-8 max-w-3xl leading-relaxed text-stone-600 dark:text-stone-400">{t.projectsIntro}</p>
        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((p) => (
            <article
              key={p.name}
              className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-6 transition hover:border-teal-600/60 hover:shadow-lg hover:shadow-teal-600/5 dark:border-stone-800 dark:bg-stone-900 dark:hover:border-teal-400/60"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-mono text-lg font-bold tracking-tight">{p.name}</h3>
                {p.status === "in-development" && (
                  <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                    {t.inDevelopment}
                  </span>
                )}
              </div>
              <p className="mt-1 font-mono text-xs text-teal-700 dark:text-teal-400">{p.highlight[lang]}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400">{p[lang]}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <li
                    key={s}
                    className="rounded-md bg-stone-100 px-2 py-1 font-mono text-[11px] text-stone-600 dark:bg-stone-800 dark:text-stone-400"
                  >
                    {s}
                  </li>
                ))}
              </ul>
              <a
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition group-hover:gap-2.5 dark:text-teal-400"
              >
                {t.viewGithub} <span aria-hidden>→</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="scroll-mt-24 py-10">
        <SectionTitle index="04">{t.experienceTitle}</SectionTitle>
        <ol className="relative space-y-10 border-l border-stone-200 pl-6 dark:border-stone-800">
          {t.experience.map((job) => (
            <li key={job.role} className="relative">
              <span className="absolute top-1.5 -left-[29px] h-2.5 w-2.5 rounded-full bg-teal-600 ring-4 ring-stone-50 dark:bg-teal-400 dark:ring-stone-950" />
              <p className="font-mono text-xs text-stone-500 dark:text-stone-400">{job.period}</p>
              <h3 className="mt-1 text-lg font-bold tracking-tight">{job.role}</h3>
              <p className="text-sm font-medium text-teal-700 dark:text-teal-400">{job.org}</p>
              <ul className="mt-3 space-y-1.5 text-sm text-stone-600 dark:text-stone-400">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="text-teal-600 dark:text-teal-400">▸</span>
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {/* Education */}
      <section id="education" className="scroll-mt-24 py-10">
        <SectionTitle index="05">{t.educationTitle}</SectionTitle>
        <div className="grid gap-5 sm:grid-cols-2">
          {t.education.map((ed) => (
            <div key={ed.degree} className="rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900">
              <p className="font-mono text-xs text-stone-500 dark:text-stone-400">{ed.period}</p>
              <h3 className="mt-2 font-bold tracking-tight">{ed.degree}</h3>
              <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{ed.school}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 py-10 pb-16">
        <SectionTitle index="06">{t.contactTitle}</SectionTitle>
        <p className="max-w-2xl leading-relaxed text-stone-600 dark:text-stone-400">{t.contactBody}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${EMAIL}`}
            className="rounded-full bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            {EMAIL}
          </a>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-stone-300 px-6 py-3 text-sm font-semibold transition hover:border-teal-600 hover:text-teal-700 dark:border-stone-700 dark:hover:border-teal-400 dark:hover:text-teal-300"
          >
            LinkedIn
          </a>
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-stone-300 px-6 py-3 text-sm font-semibold transition hover:border-teal-600 hover:text-teal-700 dark:border-stone-700 dark:hover:border-teal-400 dark:hover:text-teal-300"
          >
            GitHub
          </a>
        </div>
      </section>

      <footer className="border-t border-stone-200 py-8 text-sm text-stone-500 dark:border-stone-800 dark:text-stone-400">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Ahmed Temimi — Montréal, Québec</p>
          <p className="font-mono text-xs">{t.footerNote}</p>
        </div>
      </footer>
    </div>
  );
}
