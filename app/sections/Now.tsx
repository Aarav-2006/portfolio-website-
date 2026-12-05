"use client";

import { motion } from "framer-motion";
import SectionLabel from "../components/SectionLabel";
import MarcChat from "../components/MarcChat";
import { projects as allProjects } from "../../lib/data";

const flagship = allProjects.find((p) => p.flagship)!;
const projects = allProjects.filter((p) => !p.flagship);

// Counted from the Marc repo on 5 Dec 2026. Update when they move.
const MARC_STATS = [
  { value: "576", label: "OFFLINE TESTS" },
  { value: "9.8K", label: "LINES OF PYTHON" },
  { value: "142", label: "COMMITS" },
  { value: "10", label: "WEEKS IN THE MAKING" },
];

function Flagship() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      className="relative mt-12 overflow-hidden rounded-3xl bg-ink text-paper md:mt-16"
    >
      <div className="grid grid-cols-1 gap-10 p-6 md:grid-cols-12 md:gap-12 md:p-10 lg:p-14">
        <div className="flex flex-col md:col-span-7">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-paper" />
              <span className="mono-label text-paper">FLAGSHIP · PRIVATE PILOT</span>
            </div>
            <span className="mono-label text-gray-2">VENTURE</span>
          </div>

          <h3
            className="display-italic mt-8 text-paper leading-[0.95]"
            style={{ fontSize: "clamp(56px, 8vw, 112px)" }}
          >
            Marc.
          </h3>
          <p className="display mt-3 text-[22px] leading-[1.15] text-gray-1 md:text-[28px]">
            An AI chief of staff,{" "}
            <span className="italic" style={{ fontStyle: "italic" }}>
              on WhatsApp.
            </span>
          </p>

          <p className="mt-6 max-w-xl text-[14px] leading-[1.6] text-gray-2 md:text-[15px]">
            {flagship.description}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-4">
            {MARC_STATS.map((s) => (
              <div key={s.label} className="bg-ink p-4">
                <div className="display-italic text-[26px] text-paper md:text-[30px]">{s.value}</div>
                <div className="mono-label mt-1 !text-[10px] text-gray-2">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-x-3 gap-y-1">
            {flagship.tags.map((t) => (
              <span key={t} className="mono-label text-gray-2">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap gap-3 pt-10">
            <a
              href={`/work/${flagship.slug}/`}
              data-cursor-hover
              className="mono-label inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-ink transition-colors hover:bg-gray-1"
            >
              READ THE CASE STUDY →
            </a>
            {flagship.site && (
              <a
                href={flagship.site}
                target="_blank"
                rel="noreferrer"
                data-cursor-hover
                className="mono-label inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-paper transition-colors hover:bg-white/10"
              >
                ASKMARCOS.IN ↗
              </a>
            )}
          </div>
        </div>

        <div className="flex flex-col md:col-span-5">
          <MarcChat tone="dark" className="flex-1" />
          <div className="mono-label mt-3 !text-[10px] text-gray-3">ILLUSTRATIVE · NAMES ARE MADE UP</div>
        </div>
      </div>
    </motion.div>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

export default function Now() {
  return (
    <section
      id="work"
      className="relative z-10 mx-auto w-full max-w-[1320px] px-4 py-24 md:px-12 md:py-32"
    >
      <div className="mb-10 flex items-end justify-between md:mb-14">
        <SectionLabel number="01" label="PROJECTS" />
        <span className="mono-label text-gray-3 hidden md:block">
          {allProjects.length} PROJECTS · 2024–2026
        </span>
      </div>

      <h2 className="display max-w-3xl text-ink text-[40px] leading-[1.05] md:text-[56px] lg:text-[72px]">
        My Projects
      </h2>

      <Flagship />

      <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border bg-rule md:mt-16 md:grid-cols-2">
        {projects.map((p, i) => {
          const isLastOdd =
            i === projects.length - 1 && projects.length % 2 !== 0;
          const cardProps = p.repo
            ? {
                href: p.repo,
                target: "_blank" as const,
                rel: "noreferrer",
                "data-cursor-hover": true,
              }
            : {};

          return (
            <motion.a
              key={p.slug}
              {...cardProps}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{
                duration: 0.7,
                delay: i * 0.06,
                ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
              }}
              className={`group relative flex flex-col bg-paper p-6 transition-all hover:bg-bg md:p-8 ${
                p.repo ? "" : "cursor-default"
              } ${isLastOdd ? "md:col-span-2" : ""}`}
            >
              {/* Status row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      p.status === "live"
                        ? "bg-ink animate-pulse"
                        : "bg-gray-2"
                    }`}
                  />
                  <span className="mono-label text-gray-3">
                    {p.status === "live"
                      ? "LIVE"
                      : p.status === "in-progress"
                        ? "IN PROGRESS"
                        : "ARCHIVED"}
                  </span>
                </div>
                {p.isVenture && (
                  <span className="mono-label text-ink">VENTURE</span>
                )}
              </div>

              <h3 className="display mt-6 text-[26px] leading-[1.1] text-ink md:text-[32px] lg:text-[36px]">
                {p.title}
              </h3>

              <p className="mt-4 flex-1 text-[14px] leading-[1.55] text-ink-soft md:text-[15px]">
                {p.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-x-3 gap-y-1">
                {p.tags.slice(0, 4).map((t) => (
                  <span key={t} className="mono-label text-gray-3">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex items-end justify-between border-t pt-4 hairline">
                <span className="mono-label text-gray-3">{p.period}</span>
                {p.repo && (
                  <span className="inline-flex items-center gap-2 transition-transform duration-300 group-hover:translate-x-1">
                    <GitHubIcon className="h-3.5 w-3.5 text-ink" />
                    <span className="mono-label text-ink">GITHUB ↗</span>
                  </span>
                )}
              </div>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}
