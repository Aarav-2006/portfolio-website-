import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import CommandPalette from "./components/CommandPalette";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

const SITE_URL = "https://aaravjhawar.is-a.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Aarav Jhawar | AI Engineer & Portfolio",
  description:
    "Founder of Marc, an AI chief of staff for founders on WhatsApp, now in private pilot. Built an enterprise MCP platform at Home First Finance. CS and AI at Plaksha University.",
  keywords: [
    "Aarav Jhawar",
    "Aarav Jhawar Plaksha",
    "Aarav Jhawar AI Engineer",
    "Marc AI chief of staff",
    "Plaksha University",
    "AI Engineer",
  ],
  authors: [{ name: "Aarav Jhawar", url: SITE_URL }],
  // No canonical here: it would be inherited by every route. Each page sets its own.
  verification: {
    google: "1BFLxs-RileQUL2puImf2ppRRNe9o0f2JGW-U8u-Hfo",
  },
  openGraph: {
    title: "Aarav Jhawar",
    description:
      "Founder of Marc, an AI chief of staff for founders on WhatsApp. CS and AI at Plaksha University.",
    type: "website",
    url: SITE_URL,
    siteName: "Aarav Jhawar",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Aarav Jhawar, founder of Marc" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aarav Jhawar",
    description:
      "Founder of Marc, an AI chief of staff for founders on WhatsApp. CS and AI at Plaksha University.",
    images: ["/og.png"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Aarav Jhawar",
  url: SITE_URL,
  jobTitle: "Founder",
  worksFor: { "@type": "Organization", name: "Marc", url: "https://www.askmarcos.in" },
  description:
    "Founder of Marc, an AI chief of staff for founders on WhatsApp. Computer Science and AI student at Plaksha University who built an enterprise MCP platform at Home First Finance.",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Plaksha University",
  },
  sameAs: [
    "https://github.com/Aarav-2006",
    "https://linkedin.com/in/aarav-jhawar-a9a9b5276",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-full bg-bg text-ink">
        {children}
        <CommandPalette />
        <Analytics />
      </body>
    </html>
  );
}
