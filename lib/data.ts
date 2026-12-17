export type Project = {
  slug: string;
  title: string;
  role: string;
  period: string;
  status: "live" | "in-progress" | "archived";
  statusLabel?: string; // overrides the label derived from status, e.g. "PRIVATE PILOT"
  description: string; // the "so what"
  tags: string[];
  repo?: string;
  isVenture?: boolean;
  caseStudy?: boolean; // card links to /work/<slug>/ instead of a repo
  flagship?: boolean; // shown as the large dark panel above the grid
  site?: string;
};

export const projects: Project[] = [
  {
    slug: "marc",
    title: "Marc: an AI chief of staff",
    role: "Founder",
    period: "Sep 2026–present",
    status: "live",
    statusLabel: "PRIVATE PILOT",
    description:
      "Marc reads a founder's Gmail and Calendar and sends what matters on WhatsApp: the three things that matter at 8 AM, a brief before every meeting, and every promise made over email, tracked in both directions. Read-only by design, built for founders in India.",
    tags: ["Python", "FastAPI", "Claude", "WhatsApp Cloud API", "MCP", "Voice AI"],
    site: "https://www.askmarcos.in",
    isVenture: true,
    caseStudy: true,
    flagship: true,
  },
  {
    slug: "enterprise-ai-data-intelligence-platform",
    title: "Enterprise AI Data Intelligence Platform (MCP)",
    role: "Sole developer · Home First Finance",
    period: "Jun 2026–Jul 2026",
    status: "archived",
    description:
      "A Model Context Protocol platform that lets Claude run enterprise dataset workflows through authenticated tools. OAuth 2.1 with PKCE, JWT, MFA and RBAC guard every endpoint, and an AI pipeline profiles, transforms and publishes sanitized datasets into PostgreSQL.",
    tags: ["Python", "MCP", "OAuth 2.1", "PostgreSQL"],
  },
  {
    slug: "universal-compression",
    title: "AI-Based Universal Compression Platform",
    role: "Founder / Solo Builder",
    period: "2025–present",
    status: "live",
    description:
      "An AI-driven compression platform that cuts storage and transmission cost while preserving task-level fidelity, aimed at AI workloads where the trade-off between ratio, quality and compute actually matters.",
    tags: ["AI", "Compression", "Python", "PyTorch"],
    isVenture: true,
    caseStudy: true,
  },
  {
    slug: "knowledge-map",
    title: "Knowledge Map",
    role: "Student Researcher · Prof. Raghav Awasthy",
    period: "2025–present",
    status: "in-progress",
    description:
      "A course knowledge graph you can query, visualise and reuse. Built on Schema.org and RDF and linked to external educational ontologies, with applications in recommendation and AI tutoring.",
    tags: ["RDF", "Schema.org", "Ontology", "Python"],
    repo: "https://github.com/Aarav-2006/Knowledge-map",
  },
  {
    slug: "early-failure-prediction",
    title: "Early Failure Prediction System",
    role: "Builder",
    period: "Jan 2025–May 2025",
    status: "archived",
    description:
      "A probabilistic sequence model trained on the HDFS log dataset to predict system failures before they happen. Built end to end (preprocessing, modelling, evaluation) with a focus on early-window precision.",
    tags: ["Jupyter", "ML", "HDFS", "Probabilistic Models"],
    repo: "https://github.com/Aarav-2006/Early-Failure-Prediction-system",
  },
  {
    slug: "email-contact-intelligence",
    title: "Enterprise Email Contact Intelligence",
    role: "Builder",
    period: "2024",
    status: "archived",
    description:
      "A Gmail contact-intelligence pipeline that processes 100,000+ business emails, with OAuth, resumable checkpointing, contact deduplication and structured output.",
    tags: ["Python", "Gmail API", "OAuth", "Pipelines"],
    repo: "https://github.com/Aarav-2006/Enterprise-Email-Contact-Intelligence-System",
  },
];

// Measured 16 Dec 2026 on Marc's origin/main: passed count from `pytest -q`
// (offline, no network), lines in agent/app/*.py, `git rev-list --count`.
// Re-measure all of them and bump MARC_STATS_AS_OF together.
export const MARC_STATS = [
  { value: "760", label: "OFFLINE TESTS" },
  { value: "9.8K", label: "LINES OF PYTHON" },
  { value: "143", label: "COMMITS" },
  { value: "10", label: "WEEKS, FIRST COMMIT TO PILOT" },
];
export const MARC_STATS_AS_OF = "16 DEC 2026";

export const awards = [
  {
    title: "Impact Lab (PCC × GWIST)",
    place: "1st place",
    body: "Designed a data-driven, financially viable strategy for gender-inclusive urban mobility, advising a public-sector task force on large-scale transport reform.",
  },
  {
    title: "VC Capstone · Bhavish Sood",
    place: "2nd place",
    body: "Ran a VC-style investment analysis of a deep-tech defence startup, covering PMF, KPIs, market size and financials, and presented an invest-or-pass recommendation to a panel of VC professionals.",
  },
  {
    title: "Cascade (PCC)",
    place: "3rd place",
    body: "Built an AI agent that evaluates companies against investor-focused factors, and shipped a working evaluation pipeline in a competitive cohort.",
  },
  {
    title: "Startup Sprint (E-Cell, Plaksha)",
    place: "2nd place",
    body: "Co-built Proximity+, an MVP for a cross-platform profile-viewing experience at seminars and events.",
  },
];

export type ExperienceEntry = {
  role: string;
  org: string;
  period: string;
  overview: string;
  highlights?: string[];
  learned: string;
  mattered: string;
};

export const experience: ExperienceEntry[] = [
  {
    role: "AI Engineer Intern",
    org: "Home First Finance",
    period: "May 2026–Jul 2026",
    overview:
      "Sole developer on five workstreams across enterprise AI, security, real-time systems and retrieval, reporting to three mentors.",
    highlights: [
      "Built an enterprise MCP platform (Python, FastMCP, Starlette, PostgreSQL): 10 to 12 authenticated tools that let Claude Desktop take a dataset from ingestion and profiling through rule generation, transformation, approval and publishing, each stage its own auditable service.",
      "Wrote the auth layer from the OAuth 2.1 spec instead of a vendor SDK: Authorization Code Flow with PKCE, JWT access tokens, TOTP MFA and role-based access control on every tool and endpoint.",
      "Shipped a multi-party WebRTC video platform (Django, React, Stream SDK) with single-use invites redeemed in atomic PostgreSQL transactions, browser-native recording and Puppeteer end-to-end tests. Diagnosed and fixed 7 cross-stack defects, including a token and room-ID mismatch and TLS/SNI filtering that blocked peer connections.",
      "Built a RAG system (LangChain, FAISS, MiniLM, Gemini 2.5 Flash) that answers only from retrieved PDF context, to cut hallucination.",
      "Designed a five-agent engineering assistant (FastAPI, Qdrant) that plans from retrieved codebase context and compiles generated code in a sandbox before a developer sees it. Validated on Chatwoot.",
      "Analysed DocIQ's production document inventory against its taxonomy, mapped variants to reusable schemas, and ranked the gaps by document frequency.",
    ],
    learned:
      "Writing OAuth 2.1 with PKCE and MFA from the spec, not a library, showed me where code that runs differs from code that is safe to hand to an LLM client. Five parallel workstreams under three mentors forced tight scoping and clean interfaces.",
    mattered:
      "My first time owning production infrastructure alone, with security and auditability as requirements from day one. The security boundary now gets designed first, not bolted on last.",
  },
  {
    role: "Student Intern",
    org: "Nippon India Mutual Fund",
    period: "Jun 2023–Jul 2023",
    overview:
      "Ran exploratory data analysis on real fund-house datasets and wrote a research report on how robo-advisory affects young investors in India.",
    learned:
      "How institutional data pipelines work in practice, and what it takes to turn raw financial data into insights decision-makers act on.",
    mattered:
      "My first exposure to production-grade financial data. It sharpened my instinct for what 'clean enough' means in the real world, which no classroom dataset does.",
  },
];
