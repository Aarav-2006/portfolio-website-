"use client";

import dynamic from "next/dynamic";
import { Fragment, useEffect, useState } from "react";
import { motion } from "framer-motion";
import CloudFallback from "../components/CloudFallback";

const CompressionCloud = dynamic(
  () => import("../components/three/CompressionCloud"),
  { ssr: false, loading: () => <CloudFallback /> }
);

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: 0.1 + i * 0.03,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

// Words are split for the staggered reveal; a real space between them keeps
// the heading's text content readable ("Aarav Jhawar", not "AaravJhawar").
const nameWords = ["Hi,", "I", "am", "Aarav", "Jhawar."];
const lineWords = "I build AI products and the infrastructure beneath them.".split(" ");

// Credibility across the body of work, not one project.
const PROOF = [
  { value: "Marc", label: "FOUNDER · PRIVATE PILOT" },
  { value: "5", label: "WORKSTREAMS, HOME FIRST FINANCE" },
  { value: "1st", label: "IMPACT LAB, PCC × GWIST" },
];

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full items-center justify-center px-4 py-24 md:px-12"
    >
      <div className="relative z-10 w-full max-w-[1320px]">
        {/* The card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="relative overflow-visible rounded-3xl border bg-paper"
          style={{ borderColor: "var(--rule)" }}
        >
          {/* Card corner crosshairs */}
          <CornerPlus className="absolute -top-px -left-px" />
          <CornerPlus className="absolute -top-px -right-px" />
          <CornerPlus className="absolute -bottom-px -left-px" />
          <CornerPlus className="absolute -bottom-px -right-px" />

          {/* Top row: wordmark + nav */}
          <div className="relative z-20 flex items-center justify-between px-6 pt-6 md:px-10 md:pt-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center gap-2"
            >
              <div className="flex h-6 w-6 items-center justify-center rounded-full border border-ink">
                <div className="h-1.5 w-1.5 rounded-full bg-ink" />
              </div>
              <span className="mono-label text-ink">AARAV</span>
            </motion.div>

            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="hidden items-center gap-6 md:flex"
            >
              {(
                [
                  { label: "HOME", href: "#top" },
                  { label: "PROJECTS", href: "#work" },
                  { label: "EXPERIENCE", href: "#experience" },
                  { label: "AWARDS", href: "#awards" },
                  { label: "CONTACT", href: "#contact" },
                ] as const
              ).map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="mono-label text-ink transition-opacity hover:opacity-50"
                >
                  {label}
                </a>
              ))}
            </motion.nav>
          </div>

          {/* Main content */}
          <div className="grid grid-cols-1 gap-6 px-6 pb-6 pt-8 md:grid-cols-12 md:gap-8 md:px-10 md:pb-10 md:pt-12 lg:gap-12">
            {/* Copy column */}
            <div className="md:col-span-7">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mono-label text-gray-3"
              >
                CS &amp; AI AT PLAKSHA UNIVERSITY
              </motion.div>

              <h1 className="display-italic mt-5 text-ink">
                <span
                  className="block leading-[0.95]"
                  style={{ fontSize: "clamp(40px, 7.5vw, 96px)" }}
                >
                  {nameWords.map((w, i) => (
                    <Fragment key={`name-${i}`}>
                      <motion.span
                        custom={i}
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        className="inline-block"
                      >
                        {w}
                      </motion.span>{" "}
                    </Fragment>
                  ))}
                </span>{" "}
                <span
                  className="mt-3 block leading-[1.05]"
                  style={{ fontSize: "clamp(22px, 3.2vw, 40px)" }}
                >
                  {lineWords.map((w, i) => (
                    <Fragment key={`line-${i}`}>
                      <motion.span
                        custom={i + nameWords.length}
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        className="inline-block"
                      >
                        {w}
                      </motion.span>{" "}
                    </Fragment>
                  ))}
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="mt-7 max-w-[560px] text-[15px] leading-[1.55] text-ink-soft md:mt-8 md:text-[16px]"
              >
                Founder of Marc, an AI chief of staff for founders on WhatsApp,
                now in private pilot. Last summer, as the sole developer on an
                enterprise MCP platform at Home First Finance, I wrote OAuth 2.1
                from the spec.
              </motion.p>

              {/* Proof */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="mt-7 grid max-w-[560px] grid-cols-3 gap-px overflow-hidden rounded-2xl border bg-rule hairline"
              >
                {PROOF.map((s) => (
                  <div key={s.label} className="bg-paper p-4">
                    <div className="display-italic text-[26px] text-ink md:text-[30px]">
                      {s.value}
                    </div>
                    <div className="mono-label mt-1 !text-[10px] leading-[1.4] text-gray-3">
                      {s.label}
                    </div>
                  </div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"
              >
                <a
                  href="#work"
                  data-cursor-hover
                  className="group inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-paper transition-all hover:bg-ink-soft"
                >
                  <span className="mono-label text-paper">SEE MY WORK</span>
                  <span className="inline-block translate-x-0 transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>

                {/* CV download is hidden on purpose, and the PDF is no longer served. */}

                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                  <span className="mono-label text-gray-3">
                    OPEN TO INTERNSHIPS
                  </span>
                </div>
              </motion.div>
            </div>

            {/* 3D column */}
            <div className="relative md:col-span-5">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.5 }}
                className="relative -mr-16 -mt-8 h-[360px] w-[calc(100%+4rem)] md:h-[520px] md:-mr-32 md:-mt-16"
              >
                {mounted && <CompressionCloud />}

                {/* The "×" overlay */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div
                    className="font-display text-[200px] font-light leading-none text-ink md:text-[280px]"
                    style={{
                      transform: "rotate(28deg)",
                      opacity: 0.18,
                      fontFamily: "var(--font-display), serif",
                      fontWeight: 200,
                    }}
                    aria-hidden
                  >
                    ×
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Bottom row: social + scroll cue */}
          <div className="flex items-end justify-between border-t px-6 py-2 md:px-10 md:py-3 hairline">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="flex flex-wrap items-center gap-x-6"
            >
              {(
                [
                  { label: "GITHUB /", href: "https://github.com/Aarav-2006", external: true },
                  { label: "LINKEDIN /", href: "https://linkedin.com/in/aarav-jhawar-a9a9b5276", external: true },
                  { label: "EMAIL /", href: "mailto:aaravjhawar578@gmail.com", external: false },
                ] as const
              ).map(({ label, href, external }) => (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  data-cursor-hover
                  className="mono-label inline-flex min-h-11 items-center text-ink transition-opacity hover:opacity-50"
                >
                  {label}
                </a>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="mono-label pb-3 text-gray-3"
            >
              SCROLL FOR MORE
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CornerPlus({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none z-20 flex h-2 w-2 items-center justify-center ${className ?? ""}`}
    >
      <div className="absolute h-px w-2 bg-ink" style={{ opacity: 0.4 }} />
      <div className="absolute h-2 w-px bg-ink" style={{ opacity: 0.4 }} />
    </div>
  );
}
