import type { Metadata } from "next";
import MarcCaseStudy from "./MarcCaseStudy";
import { MARC_STATS } from "../../../lib/data";

export const metadata: Metadata = {
  title: "Marc: an AI chief of staff on WhatsApp | Aarav Jhawar",
  description: `Case study: Marc reads a founder's Gmail and Calendar and sends what matters on WhatsApp. A three-stage email filter, a promise tracker, MCP connectors, voice onboarding and ${MARC_STATS[0].value} offline tests.`,
  alternates: { canonical: "/work/marc/" },
  openGraph: {
    title: "Marc: an AI chief of staff on WhatsApp",
    description: "How I built Marc: the brain, the plumbing, and the trust model.",
    url: "/work/marc/",
    type: "article",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Aarav Jhawar, founder of Marc" }],
  },
};

export default function Page() {
  return <MarcCaseStudy />;
}
