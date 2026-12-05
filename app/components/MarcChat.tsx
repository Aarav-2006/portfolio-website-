"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export type ChatMessage = { from: "marc" | "me"; time: string; lines: string[] };

// Illustrative conversation: what a founder sees on WhatsApp. Names are made up.
export const MORNING: ChatMessage[] = [
  {
    from: "marc",
    time: "8:00 AM",
    lines: [
      "Good morning, Aarav. Three things matter today:",
      "1. *Send Rohan the deck.* You promised it by Friday, and he follows up on Mondays.",
      "2. *Investor call at 3.* Last time she asked about churn. Have the cohort numbers ready.",
      "3. *Priya's intro is two days late.* Worth a gentle nudge.",
      "Everything else can wait.",
    ],
  },
  { from: "me", time: "2:49 PM", lines: ["prep me for the 3pm"] },
  {
    from: "marc",
    time: "2:50 PM",
    lines: [
      "*Neha, partner at a seed fund.* You last spoke on 12 Nov.",
      "Still open: the cohort sheet you said you'd send.",
      "She'll likely ask about CAC payback.",
    ],
  },
];

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

function Rich({ text }: { text: string }) {
  // WhatsApp's *bold*
  return (
    <>
      {text.split(/(\*[^*]+\*)/).map((part, i) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <strong key={i} className="font-semibold">
            {part.slice(1, -1)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export default function MarcChat({
  messages = MORNING,
  tone = "dark",
  className = "",
}: {
  messages?: ChatMessage[];
  tone?: "dark" | "light";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setShown(messages.length);
      return;
    }
    if (shown >= messages.length) return;
    const fromMarc = messages[shown].from === "marc";
    setTyping(fromMarc);
    const t = setTimeout(
      () => {
        setTyping(false);
        setShown((n) => n + 1);
      },
      shown === 0 ? 900 : fromMarc ? 1400 : 1100
    );
    return () => clearTimeout(t);
  }, [inView, shown, messages, reduce]);

  const dark = tone === "dark";
  const frame = dark ? "bg-ink-soft border-white/10" : "bg-bg border-[color:var(--rule)]";
  const marcBubble = dark ? "bg-ink text-paper" : "bg-paper text-ink";
  const meBubble = dark ? "bg-paper text-ink" : "bg-ink text-paper";
  const muted = dark ? "text-gray-2" : "text-gray-3";

  return (
    <div
      ref={ref}
      className={`flex flex-col overflow-hidden rounded-[28px] border ${frame} ${className}`}
      aria-label="An example WhatsApp conversation with Marc"
    >
      {/* Header */}
      <div className={`flex items-center gap-3 border-b px-5 py-4 ${dark ? "border-white/10" : "hairline"}`}>
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-full border ${
            dark ? "border-paper" : "border-ink"
          }`}
        >
          <div className={`h-2 w-2 rounded-full ${dark ? "bg-paper" : "bg-ink"} animate-pulse`} />
        </div>
        <div className="leading-tight">
          <div className={`text-[14px] font-semibold ${dark ? "text-paper" : "text-ink"}`}>Marc</div>
          <div className={`mono-label !text-[10px] ${muted}`}>{typing ? "typing…" : "WhatsApp · online"}</div>
        </div>
      </div>

      {/* Thread */}
      <div className="flex min-h-[340px] flex-1 flex-col justify-end gap-3 px-4 py-5 md:px-5">
        <AnimatePresence initial={false}>
          {messages.slice(0, shown).map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, ease }}
              className={`max-w-[88%] rounded-2xl px-4 py-3 text-[13px] leading-[1.5] md:text-[14px] ${
                m.from === "marc" ? `self-start rounded-bl-md ${marcBubble}` : `self-end rounded-br-md ${meBubble}`
              }`}
            >
              {m.lines.map((l, j) => (
                <p key={j} className={j ? "mt-1.5" : ""}>
                  <Rich text={l} />
                </p>
              ))}
              <div className={`mono-label mt-2 text-right !text-[9px] ${m.from === "marc" ? muted : "opacity-60"}`}>
                {m.time}
              </div>
            </motion.div>
          ))}
          {typing && (
            <motion.div
              key="typing"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`flex gap-1 self-start rounded-2xl rounded-bl-md px-4 py-3 ${marcBubble}`}
              aria-hidden
            >
              {[0, 1, 2].map((d) => (
                <motion.span
                  key={d}
                  className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-gray-2" : "bg-gray-3"}`}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: d * 0.15 }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
