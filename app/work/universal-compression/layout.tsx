import type { Metadata } from "next";
import { projects } from "../../../lib/data";

const project = projects.find((p) => p.slug === "universal-compression")!;

// page.tsx is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: `${project.title} | Aarav Jhawar`,
  description: project.description,
  alternates: { canonical: "/work/universal-compression/" },
  openGraph: {
    title: project.title,
    description: project.description,
    url: "/work/universal-compression/",
    type: "article",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Aarav Jhawar, founder of Marc" }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
