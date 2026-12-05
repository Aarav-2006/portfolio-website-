"use client";

import { motion } from "framer-motion";
import Cursor from "../../components/Cursor";
import CornerCrosshairs from "../../components/CornerCrosshairs";
import BackgroundLayer from "../../components/BackgroundLayer";
import { SectionDivider } from "../../components/SectionLabel";
import MarcChat from "../../components/MarcChat";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const SITE = "https://www.askmarcos.in";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.3 + i * 0.06, ease } }),
};

const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-10% 0px" },
  transition: { duration: 0.7, delay: i * 0.06, ease },
});

const FEATURES = [
  {
    when: "8:00 AM",
    title: "The daily brief",
    body: "Up to three things that matter today, each with the reason it can't wait. Generated ten minutes early, sent on the minute in the founder's own timezone, and also drawn as an iPhone lock-screen image.",
  },
  {
    when: "10 MIN BEFORE",
    title: "Meeting prep",
    body: "Who they are, when you last spoke, what's still open between you, and what they'll probably ask. Pulled from the thread history, not from a form.",
  },
  {
    when: "ALWAYS ON",
    title: "Promise keeper",
    body: "Every commitment made over email, in both directions: what you owe people and what they owe you. Marc nudges before one slips, and quietly drops a promise once its thread goes cold.",
  },
];

const ALSO = [
  "“brief me” on demand",
  "9 PM preview of tomorrow",
  "Deal radar: threads gone quiet",
  "Burn Sentry: bills and failed payments",
  "Standing notes in plain English",
  "Voice notes understood",
];

const PIPELINE = [
  {
    step: "CONNECT",
    title: "Read-only access",
    items: ["Gmail + Calendar over OAuth, read-only scopes", "Outlook via Microsoft Graph", "Any app with a remote MCP server"],
  },
  {
    step: "SORT",
    title: "Triage",
    items: ["Free rules drop promotions and no-reply mail", "A small, fast model labels the rest", "Only what matters reaches the brain"],
  },
  {
    step: "THINK",
    title: "The brain",
    items: ["Brief, promises, meeting prep", "Founder profile + standing notes", "Nightly memory of people and links"],
  },
  {
    step: "DELIVER",
    title: "WhatsApp",
    items: ["Approved utility templates", "Interactive “Why these?” replies", "Lock-screen image, voice"],
  },
];

const TECH = [
  {
    area: "THE BRAIN",
    points: [
      "A three-stage filter: free rules drop promotions, bulk mail and no-reply senders; a small, fast model triages the rest in parallel; only what survives reaches the main model. That keeps both cost and noise down.",
      "One gateway for every model call, with Pydantic-validated structured outputs, per-founder cost logging, prompt caching, and a switch between Claude and Gemini without touching feature code.",
      "A promise tracker that pulls commitments out of email threads in both directions, with due dates, and expires undated promises after three weeks of silence.",
      "A nightly memory pass that learns who people are and how they connect, using embeddings, so the morning brief knows who matters.",
    ],
  },
  {
    area: "THE PLUMBING",
    points: [
      "A timezone-aware scheduler that wakes every minute, works out whose local 7:50 it is, builds that founder's brief, and sends it at 8:00 on the dot.",
      "A WhatsApp Cloud API integration with signed webhooks, approved message templates for outside the 24-hour window, interactive replies, and voice notes.",
      "A Model Context Protocol client with OAuth and dynamic client registration, so a founder can plug in any app that has a remote MCP server, beside native Google and Microsoft connectors.",
      "FastAPI and SQLAlchemy on Postgres (Supabase), deployed on Railway, with Sentry for errors and admin commands over WhatsApp for stats, retention and access.",
    ],
  },
  {
    area: "SECURITY & TRUST",
    points: [
      "Read-only by design: v1 cannot send, reply, book or delete anything. Acting comes later, behind an approval step.",
      "Google refresh tokens are encrypted with Fernet before they reach the database, and access can be revoked with Google in one command.",
      "Every webhook is checked against Meta's HMAC-SHA256 signature. Sliding-window rate limits stop one person, a stranger or a script from running up the AI bill.",
      "Email text is escaped before it enters a prompt, and the MCP connector refuses any address that isn't public HTTPS, so a pasted link can't reach the private network.",
    ],
  },
  {
    area: "VOICE & DELIVERY",
    points: [
      "Onboarding is a ten-minute voice conversation in the browser that builds the founder's profile from about twenty questions.",
      "An in-house voice service on Pipecat, with Sarvam speech-to-text for Indian code-mixed speech and Cartesia text-to-speech, much cheaper per call than a hosted voice platform.",
      "The brief is rendered as an iPhone lock-screen image with Pillow, in the landing page's night palette.",
      "576 offline tests that need no network, including messy real-life scenarios, run before anything ships.",
    ],
  },
];

const NUMBERS = [
  { value: "576", label: "OFFLINE TESTS" },
  { value: "9.8K", label: "LINES OF PYTHON" },
  { value: "142", label: "COMMITS" },
  { value: "10", label: "WEEKS, FIRST COMMIT TO PILOT" },
];

const DECISIONS = [
  {
    title: "Read-only first",
    body: "One wrong email sent on a founder's behalf loses their trust for good. So v1 only reads. Trust is earned in stages: propose, then one-tap approve, then act.",
  },
  {
    title: "WhatsApp, not an app",
    body: "Founders in India already live in WhatsApp. No install, no new inbox to check. The hard part moved to the plumbing: templates, the 24-hour window and Meta's review.",
  },
  {
    title: "One process, one clock",
    body: "The scheduler runs inside the web server, so there's one instance to reason about. Rate limits live in memory for now; they move to Redis when Marc needs a second replica.",
  },
];

function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-10 md:mb-14">
      <div className="mono-label flex items-center gap-2 text-gray-3">
        <span className="inline-block h-2 w-2">
          <span className="absolute h-px w-2 bg-gray-2" />
          <span className="absolute h-2 w-px bg-gray-2" />
        </span>
        <span>{children}</span>
      </div>
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="mono-label text-gray-3">{label}</div>
      <div className="mt-1 text-[14px] text-ink md:text-[15px]">{value}</div>
    </div>
  );
}

const section = "relative z-10 mx-auto w-full max-w-[1320px] px-4 py-24 md:px-12 md:py-32";

export default function MarcCaseStudy() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <BackgroundLayer />
      <Cursor />
      <CornerCrosshairs />

      {/* Top nav */}
      <div className="relative z-30 mx-auto flex max-w-[1320px] items-center justify-between px-4 py-6 md:px-12 md:py-8">
        <a href="/" data-cursor-hover className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full border border-ink">
            <div className="h-1.5 w-1.5 rounded-full bg-ink" />
          </div>
          <span className="mono-label text-ink">AARAV</span>
        </a>
        <nav className="hidden items-center gap-6 md:flex">
          {[
            { label: "HOME", href: "/#top" },
            { label: "PROJECTS", href: "/#work" },
            { label: "EXPERIENCE", href: "/#experience" },
            { label: "AWARDS", href: "/#awards" },
            { label: "CONTACT", href: "/#contact" },
          ].map(({ label, href }) => (
            <a key={label} href={href} className="mono-label text-ink transition-opacity hover:opacity-50">
              {label}
            </a>
          ))}
        </nav>
      </div>

      {/* Hero */}
      <section className="relative z-10 mx-auto w-full max-w-[1320px] px-4 pb-24 md:px-12 md:pb-32">
        <div className="mb-10 flex items-end justify-between md:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mono-label flex items-center gap-2 text-gray-3"
          >
            <span className="inline-block h-2 w-2">
              <span className="absolute h-px w-2 bg-gray-2" />
              <span className="absolute h-2 w-px bg-gray-2" />
            </span>
            <span>CASE STUDY · FLAGSHIP</span>
          </motion.div>
          <span className="mono-label hidden text-gray-3 md:block">● PRIVATE PILOT</span>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-8">
            <h1 className="display-italic text-ink leading-[0.95]" style={{ fontSize: "clamp(44px, 7.2vw, 108px)" }}>
              {["Marc.", "Chief of staff", "on WhatsApp."].map((w, i) => (
                <motion.span key={w} custom={i} variants={fadeUp} initial="hidden" animate="show" className="block">
                  {w}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-8 max-w-2xl text-[16px] leading-[1.55] text-ink-soft md:text-[18px]"
            >
              Founders don&apos;t need more information. They need someone to tell them what matters. Marc reads a
              founder&apos;s Gmail and Calendar and sends it on WhatsApp: three priorities every morning, a brief before
              every meeting, and every promise made over email, kept track of in both directions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              <a
                href={SITE}
                target="_blank"
                rel="noreferrer"
                data-cursor-hover
                className="mono-label inline-flex items-center gap-2 rounded-full border border-ink bg-ink px-5 py-3 text-paper transition-colors hover:bg-ink-soft"
              >
                ASKMARCOS.IN ↗
              </a>
              <a
                href="mailto:aaravjhawar578@gmail.com?subject=Marc"
                data-cursor-hover
                className="mono-label inline-flex items-center gap-2 rounded-full border px-5 py-3 text-ink transition-colors hover:bg-paper"
                style={{ borderColor: "var(--rule)" }}
              >
                ASK FOR A WALKTHROUGH →
              </a>
            </motion.div>
          </div>

          <div className="md:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="grid grid-cols-2 gap-6 md:grid-cols-1"
            >
              <Meta label="ROLE" value="Co-founder · Built the agent" />
              <Meta label="STATUS" value="● Private pilot" />
              <Meta label="PERIOD" value="Sep 2026–present" />
              <Meta label="STACK" value="Python · FastAPI · Claude · WhatsApp" />
              <Meta label="CODE" value="Private repo · walkthrough on request" />
            </motion.div>
          </div>
        </div>

        {/* Live replay, in place of the 3D piece */}
        <div
          className="relative mt-16 w-full overflow-hidden rounded-3xl border bg-paper md:mt-24"
          style={{ borderColor: "var(--rule)" }}
        >
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden>
            <div
              className="text-ink"
              style={{
                opacity: 0.06,
                fontSize: "clamp(160px, 26vw, 360px)",
                fontFamily: "var(--font-display), serif",
                fontStyle: "italic",
                fontWeight: 700,
                letterSpacing: "-0.04em",
                lineHeight: 1,
              }}
            >
              8:00
            </div>
          </div>
          <div className="relative flex justify-center px-4 pb-28 pt-10 md:pb-24 md:pt-14">
            <MarcChat tone="light" className="w-full max-w-[440px] shadow-[0_30px_80px_-40px_rgba(11,11,12,0.35)]" />
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between md:bottom-6 md:left-6 md:right-6">
            <div>
              <div className="mono-label text-gray-3">EVERY MORNING</div>
              <div className="display-italic mt-1 text-[24px] text-ink md:text-[32px]">3 things</div>
              <div className="mono-label mt-1 text-gray-3">THAT MATTER TODAY</div>
            </div>
            <div className="mono-label hidden text-right text-gray-3 sm:block">
              ILLUSTRATIVE
              <br />
              NAMES ARE MADE UP
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* What it does */}
      <section className={section}>
        <Label>WHAT IT DOES</Label>
        <h2 className="display max-w-4xl text-ink text-[40px] leading-[1.05] md:text-[56px] lg:text-[72px]">
          Your inbox, read for you.
          <br />
          <span className="italic" style={{ fontStyle: "italic" }}>
            What matters, sent to you.
          </span>
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border bg-rule md:mt-16 md:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div key={f.title} {...reveal(i)} className="bg-paper p-6 md:p-10">
              <div className="flex items-center justify-between">
                <div className="mono-label text-gray-3">{String(i + 1).padStart(2, "0")}</div>
                <div className="mono-label text-ink">{f.when}</div>
              </div>
              <h3 className="display mt-4 text-[24px] leading-[1.1] text-ink md:text-[32px]">{f.title}</h3>
              <p className="mt-4 text-[14px] leading-[1.55] text-ink-soft md:text-[15px]">{f.body}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          <span className="mono-label text-ink">ALSO</span>
          {ALSO.map((a) => (
            <span key={a} className="mono-label text-gray-3">
              {a}
            </span>
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* How it works */}
      <section className={section}>
        <Label>HOW IT WORKS</Label>
        <h2 className="display max-w-4xl text-ink text-[40px] leading-[1.05] md:text-[56px] lg:text-[64px]">
          Four stages,
          <span className="italic" style={{ fontStyle: "italic" }}>
            {" "}
            one direction.
          </span>
        </h2>
        <p className="mt-8 max-w-2xl text-[16px] leading-[1.6] text-ink-soft md:text-[18px]">
          Data only flows one way: in from the founder&apos;s accounts, out as a message. Nothing is written back.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border bg-rule md:mt-16 md:grid-cols-4">
          {PIPELINE.map((p, i) => (
            <motion.div key={p.step} {...reveal(i)} className="relative bg-paper p-6 md:p-8">
              <div className="flex items-center justify-between">
                <span className="mono-label text-gray-3">
                  {String(i + 1).padStart(2, "0")} · {p.step}
                </span>
                {i < PIPELINE.length - 1 && (
                  <span className="mono-label text-gray-2" aria-hidden>
                    <span className="hidden md:inline">→</span>
                    <span className="md:hidden">↓</span>
                  </span>
                )}
              </div>
              <h3 className="display-italic mt-6 text-[26px] leading-[1.1] text-ink md:text-[30px]">{p.title}</h3>
              <ul className="mt-5 flex flex-col gap-2">
                {p.items.map((it) => (
                  <li key={it} className="text-[14px] leading-[1.5] text-ink-soft">
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* Key technical work */}
      <section className={section}>
        <Label>KEY TECHNICAL WORK</Label>
        <h2 className="display max-w-4xl text-ink text-[40px] leading-[1.05] md:text-[56px] lg:text-[64px]">
          What&apos;s under
          <span className="italic" style={{ fontStyle: "italic" }}>
            {" "}
            the hood.
          </span>
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-2 md:gap-8">
          {TECH.map((t, i) => (
            <motion.div
              key={t.area}
              {...reveal(i)}
              className="overflow-hidden rounded-2xl border bg-paper hairline"
            >
              <div className="flex items-center gap-4 border-b px-6 py-5 hairline md:px-8">
                <span className="mono-label text-gray-3">{String(i + 1).padStart(2, "0")}</span>
                <span className="mono-label text-ink">{t.area}</span>
              </div>
              <ul className="flex flex-col gap-3 px-6 py-6 md:px-8 md:py-8">
                {t.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[14px] leading-[1.65] text-ink-soft md:text-[15px]">
                    <span className="mt-[2px] shrink-0 text-gray-3">→</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* By the numbers */}
      <section className={section}>
        <Label>BY THE NUMBERS</Label>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-rule md:grid-cols-4">
          {NUMBERS.map((n, i) => (
            <motion.div key={n.label} {...reveal(i)} className="bg-paper p-6 md:p-10">
              <div className="display-italic text-[44px] leading-none text-ink md:text-[64px]">{n.value}</div>
              <div className="mono-label mt-3 text-gray-3">{n.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* Decisions */}
      <section className={section}>
        <Label>DECISIONS &amp; TRADE-OFFS</Label>
        <h2 className="display max-w-4xl text-ink text-[40px] leading-[1.05] md:text-[56px] lg:text-[64px]">
          The calls
          <span className="italic" style={{ fontStyle: "italic" }}>
            {" "}
            that shaped it.
          </span>
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border bg-rule md:mt-16 md:grid-cols-3">
          {DECISIONS.map((d, i) => (
            <motion.div key={d.title} {...reveal(i)} className="bg-paper p-6 md:p-10">
              <div className="mono-label text-gray-3">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="display mt-4 text-[24px] leading-[1.1] text-ink md:text-[32px]">{d.title}</h3>
              <p className="mt-4 text-[14px] leading-[1.55] text-ink-soft md:text-[15px]">{d.body}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border bg-paper p-6 md:p-10" style={{ borderColor: "var(--rule)" }}>
          <div className="mono-label text-gray-3">WHAT&apos;S NEXT</div>
          <p className="mt-3 max-w-3xl text-[15px] leading-[1.6] text-ink-soft md:text-[16px]">
            One-tap approvals, so Marc can draft the reply and the founder only has to say yes. Then autonomy, but only
            for the kinds of action a founder has explicitly trusted it with. Spoken briefs and calls are next on the
            voice side.
          </p>
        </div>
      </section>

      <SectionDivider />

      {/* Open to */}
      <section className={section}>
        <div className="rounded-2xl border bg-paper p-8 md:p-14" style={{ borderColor: "var(--rule)" }}>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink" />
            <span className="mono-label text-ink">OPEN TO</span>
          </div>
          <h2 className="display mt-4 max-w-3xl text-ink text-[36px] leading-[1.05] md:text-[56px]">
            Running a startup?
            <br />
            <span className="italic" style={{ fontStyle: "italic" }}>
              Let Marc read your inbox.
            </span>
          </h2>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={SITE}
              target="_blank"
              rel="noreferrer"
              data-cursor-hover
              className="mono-label inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-paper transition-colors hover:bg-ink-soft"
            >
              JOIN THE WAITLIST ↗
            </a>
            <a
              href="mailto:aaravjhawar578@gmail.com?subject=Marc"
              data-cursor-hover
              className="mono-label inline-flex items-center gap-2 rounded-full border px-5 py-3 text-ink transition-colors hover:bg-bg"
              style={{ borderColor: "var(--rule)" }}
            >
              EMAIL ME ↗
            </a>
            <a
              href="https://linkedin.com/in/aarav-jhawar-a9a9b5276"
              target="_blank"
              rel="noreferrer"
              data-cursor-hover
              className="mono-label inline-flex items-center gap-2 rounded-full border px-5 py-3 text-ink transition-colors hover:bg-bg"
              style={{ borderColor: "var(--rule)" }}
            >
              LINKEDIN ↗
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 mt-12 border-t bg-paper py-10 md:py-14">
        <div className="mx-auto max-w-[1320px] px-4 md:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <a href="/" data-cursor-hover className="display-italic text-[28px] text-ink md:text-[36px]">
              Aarav Jhawar.
            </a>
            <p className="mono-label text-gray-3">© 2026 · BUILT IN PLAKSHA · DEPLOYED FROM EVERYWHERE</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
