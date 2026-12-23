import { About, Gallery, Media, Post, Project, Tenant } from "../../payload-types";
import { getSlug } from "./getSlug";

export const API = (process.env.NEXT_PUBLIC_API || "http://localhost:3000").replace(/\/admin$/, "");
export const PAYLOAD_API_URL = API + "/admin/api";

type CollectionResponse<T> = {
  docs: T[];
  totalDocs: number;
  limit: number;
  totalPages: number;
  page: number;
  pagingCounter: number;
  hasPrevPage: boolean;
  hasNextPage: boolean;
  prevPage: number | null;
  nextPage: number | null;
};

export async function getAbouts(): Promise<About[]> {
  try {
    const res = await fetch(`${PAYLOAD_API_URL}/abouts/by-slug/${await getSlug()}`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      return [];
    }
    return res.json();
  } catch {
    return [];
  }
}

export async function getAbout(): Promise<About | null> {
  const abouts = await getAbouts();
  return abouts && abouts.length > 0 ? abouts[0] : null;
}

const EXCLUDED_PROJECT_SLUGS = ["macImpetusNutri", "banking-app"];

// Ordered public project list for the main portfolio tenant. Other projects in
// the CMS stay reachable by direct /work/<slug> URL, but only these are shown
// in listings and the sitemap. Edit this list to curate the portfolio.
const FEATURED_PROJECT_SLUGS = [
  "hermes",
  "afno-events",
  "syasyah-samaj",
  "nepse-analyser",
  "8848-ui",
  "astro-guru",
];

const EIGHT_EIGHT_FORTY_EIGHT_PROJECT: Project = {
  id: 9998,
  title: "8848 UI — Mountain-Inspired Design System",
  slug: "8848-ui",
  description:
    "Open-source React 19 component system built on Radix primitives and Tailwind CSS v4 OKLCH tokens. Includes 40+ components and agentic UI patterns (ExecutionCard, ToolCallInspector, MountainContour), a shadcn-compatible component registry, and an MCP server for browsing components.",
  client: "Open Source / Developer Tooling",
  role: "Creator & Maintainer",
  timeframe: "2026 – Present",
  createdAt: "2026-09-27T00:00:00.000Z",
  updatedAt: "2026-09-27T00:00:00.000Z",
  metrics: [
    { value: "40+", label: "React components", id: "8m1" },
    { value: "7 pkgs", label: "Published to npm", id: "8m2" },
    { value: "MCP", label: "AI assistant server", id: "8m3" },
  ],
  features: [
    {
      title: "OKLCH Token System",
      description:
        "Alpine Blue + Sunrise Orange palette with perceptual slate scale and semantic light/dark tokens in Tailwind v4.",
      id: "8f1",
    },
    {
      title: "Agentic Component Suite",
      description:
        "ExecutionCard, ToolCallInspector, ApprovalPrompt, ExecutorNode, TelemetryChip — purpose-built for autonomous AI interfaces.",
      id: "8f2",
    },
    {
      title: "shadcn-Compatible Registry",
      description:
        "Live component registry at 8848.aayurtshrestha.com.np/r with copy-paste ownership and namespace install support.",
      id: "8f3",
    },
    {
      title: "MCP Server for AI",
      description:
        "@aayurt/8848-ui-mcp exposes list/search/get_component tools so AI assistants can browse and use components autonomously.",
      id: "8f4",
    },
  ],
  benefits: [
    {
      benefit:
        "Compact control sizes (28–44px) and token-driven theming keep dense product interfaces consistent.",
      id: "8b1",
    },
    {
      benefit:
        "Agentic UI patterns provide reusable building blocks for tool-calling and approval interfaces.",
      id: "8b2",
    },
  ],
  techStack: [
    { tech: "React 19", id: "8t1" },
    { tech: "Tailwind CSS v4", id: "8t2" },
    { tech: "Radix UI", id: "8t3" },
    { tech: "OKLCH / CSS Variables", id: "8t4" },
    { tech: "MCP Protocol", id: "8t5" },
    { tech: "TypeScript", id: "8t6" },
  ],
  links: {
    liveUrl: "https://8848.aayurtshrestha.com.np",
    repoUrl: "https://github.com/aayurt/8848-ui",
  } as Project["links"],
  content: {
    root: {
      type: "root",
      format: "",
      indent: 0,
      version: 1,
      direction: "ltr",
      children: [
        {
          type: "heading",
          tag: "h2",
          format: "",
          indent: 0,
          version: 1,
          children: [
            {
              type: "text",
              text: "Mountain-Inspired Design System for Modern React Interfaces",
              format: 1,
              version: 1,
              detail: 0,
              mode: "normal",
              style: "",
            },
          ],
        },
        {
          type: "paragraph",
          format: "",
          indent: 0,
          version: 1,
          children: [
            {
              type: "text",
              text: "8848 UI (named after Everest's 8,848 m summit) is a minimal, precise design system built on accessible Radix primitives, Tailwind CSS v4 OKLCH tokens, and a live shadcn-compatible component registry. It includes dedicated agentic UI patterns — ExecutionCard, ToolCallInspector, ApprovalPrompt — for interfaces that surface tool calls and approvals.",
              format: 0,
              version: 1,
              detail: 0,
              mode: "normal",
              style: "",
            },
          ],
        },
        {
          type: "heading",
          tag: "h3",
          format: "",
          indent: 0,
          version: 1,
          children: [
            {
              type: "text",
              text: "Architecture & Design Decisions",
              format: 1,
              version: 1,
              detail: 0,
              mode: "normal",
              style: "",
            },
          ],
        },
        {
          type: "paragraph",
          format: "",
          indent: 0,
          version: 1,
          children: [
            {
              type: "text",
              text: "1. OKLCH Color System: A perceptual palette with light/dark semantic tokens across the Alpine Blue → Sunrise Orange range.\n2. Compact Control Sizes: 28–44px heights, 6–9px radii, 1px borders, and a -1px hover lift for dense interfaces.\n3. MCP Server Integration: @aayurt/8848-ui-mcp lets AI assistants browse the component registry, search components by keyword, and fetch component source.\n4. Elevation System: Five named levels (basecamp → trail → ridge → summit → expedition) provide depth hierarchy without heavy shadows.",
              format: 0,
              version: 1,
              detail: 0,
              mode: "normal",
              style: "",
            },
          ],
        },
      ],
    },
  },
};

const HERMES_PROJECT: Project = {
  id: 9999,
  title: "Hermes — Multi-Agent Engineering Workbench",
  slug: "hermes",
  description:
    "Experimental multi-agent workbench for exploring end-to-end software tasks. Combines DAG-based task planning, parallel containerized workers, MCP tool servers, and test/lint feedback loops.",
  client: "Independent R&D",
  role: "Creator & Lead Engineer",
  timeframe: "2025 – Present",
  createdAt: "2026-03-01T00:00:00.000Z",
  updatedAt: "2026-09-25T00:00:00.000Z",
  metrics: [
    { value: "DAG", label: "Task planning", id: "m1" },
    { value: "Docker", label: "Sandboxed workers", id: "m2" },
    { value: "MCP", label: "Tool protocol", id: "m3" },
  ],
  features: [
    {
      title: "DAG Task Planner",
      description: "Decomposes a task specification into a dependency graph of worker tasks.",
      id: "f1",
    },
    {
      title: "Sandboxed Docker Workers",
      description: "Runs workers in containers to keep task execution separate from the host.",
      id: "f2",
    },
    {
      title: "Model Context Protocol (MCP)",
      description: "Exposes tool interfaces for parsing, file operations, and Git workflows.",
      id: "f3",
    },
    {
      title: "Test & Lint Feedback",
      description: "Returns test and lint failures to the planner for bounded retry attempts.",
      id: "f4",
    },
  ],
  benefits: [
    {
      benefit:
        "Explores how decomposed tasks can be checked against tests and lint before changes are accepted.",
      id: "b1",
    },
    { benefit: "Feeds failures back into the plan within a bounded number of retries.", id: "b2" },
  ],
  techStack: [
    { tech: "TypeScript", id: "t1" },
    { tech: "Docker", id: "t2" },
    { tech: "MCP Protocol", id: "t3" },
    { tech: "Next.js", id: "t4" },
    { tech: "Node.js", id: "t5" },
  ],
  content: {
    root: {
      type: "root",
      format: "",
      indent: 0,
      version: 1,
      direction: "ltr",
      children: [
        {
          type: "heading",
          tag: "h2",
          format: "",
          indent: 0,
          version: 1,
          children: [
            {
              type: "text",
              text: "Architecture Overview",
              format: 1,
              version: 1,
              detail: 0,
              mode: "normal",
              style: "",
            },
          ],
        },
        {
          type: "paragraph",
          format: "",
          indent: 0,
          version: 1,
          children: [
            {
              type: "text",
              text: "Hermes is an experimental multi-agent workbench for exploring how software tasks can be decomposed, executed, and checked. It coordinates a directed acyclic graph (DAG) of worker tasks running in sandboxed Docker containers rather than relying on single-turn code generation.",
              format: 0,
              version: 1,
              detail: 0,
              mode: "normal",
              style: "",
            },
          ],
        },
        {
          type: "heading",
          tag: "h3",
          format: "",
          indent: 0,
          version: 1,
          children: [
            {
              type: "text",
              text: "Key Architectural Highlights",
              format: 1,
              version: 1,
              detail: 0,
              mode: "normal",
              style: "",
            },
          ],
        },
        {
          type: "paragraph",
          format: "",
          indent: 0,
          version: 1,
          children: [
            {
              type: "text",
              text: "1. Orchestrator-Worker Decomposition: A task specification is split into smaller tasks with explicit scope and acceptance checks.\n2. Sandboxed Execution: Workers run in Docker containers with ephemeral worktrees and isolated environments.\n3. Verification Gates: Compilation, lint, and unit-test results are used to decide whether a change can proceed.\n4. Bounded Retries: Test and diagnostic output can be returned to a worker for a limited number of correction attempts.",
              format: 0,
              version: 1,
              detail: 0,
              mode: "normal",
              style: "",
            },
          ],
        },
      ],
    },
  },
};

function enrichProject(p: Project): Project {
  if (p.slug === "syasyah-samaj") {
    return {
      ...p,
      title: "Syasyah Samaj — Community Billing & Accounting Platform",
      description:
        "Multi-tenant, offline-first billing and accounting platform for Syasyah Samaj, a Newar community organisation in Lalitpur. Ten Ilaka books share a Payload/PostgreSQL backend, an IndexedDB React SPA, and a Tauri desktop client, alongside a public community portal.",
      links: {
        ...p.links,
        liveUrl: "https://syasyahsamaj.com",
      },
      metrics: [
        { value: "10", label: "Ilaka books", id: "s1" },
        { value: "Offline-first", label: "IndexedDB + SQLite", id: "s2" },
        { value: "Trilingual", label: "English · नेपाली · नेवाः भाय्", id: "s3" },
      ],
      features: [
        {
          title: "Multi-Tenant Ilaka Books",
          description:
            "Each Ilaka keeps its own members, accounts, vouchers, and fiscal years; central users can review and consolidate across the ten books.",
          id: "sf1",
        },
        {
          title: "Offline-First Sync",
          description:
            "A React 19 SPA caches reads in IndexedDB and queues writes in an outbox, with a sync engine and server/local conflict resolution. A Tauri desktop client stores the same data in SQLite.",
          id: "sf2",
        },
        {
          title: "Double-Entry Accounting",
          description:
            "Vouchers, daybooks, trial balance, general ledger, financial statements, bank reconciliation, fixed assets, VAT, payroll, donations, and membership receipts.",
          id: "sf3",
        },
        {
          title: "Import/Export & Localization",
          description:
            "Excel import/export with three-tier dedup and validation previews, plus BS/AD dates, Devanagari digits, amounts in words, and English, Nepali, and Nepal Bhasa interfaces.",
          id: "sf4",
        },
      ],
      benefits: [
        {
          benefit:
            "Data entry keeps working when connectivity drops, then reconciles through an explicit outbox and conflict-resolution flow.",
          id: "sb1",
        },
        {
          benefit:
            "Keeps each Ilaka's books separate while still allowing central consolidation and reporting.",
          id: "sb2",
        },
      ],
      techStack: [
        { tech: "React 19 + Vite", id: "st1" },
        { tech: "IndexedDB + outbox", id: "st2" },
        { tech: "Tauri / SQLite", id: "st3" },
        { tech: "Payload CMS 3", id: "st4" },
        { tech: "PostgreSQL", id: "st5" },
      ],
    };
  }

  if (p.slug === "afno-events") {
    return {
      ...p,
      title: "Afno Events — Event Ticketing & Organiser Platform",
      description:
        "Event ticketing and marketing platform for Nepalese diaspora events in Britain. Includes Next.js 15 web discovery, a Flutter mobile app, Stripe multi-tier checkout, QR tickets, a live door scanner, and organiser dashboards.",
      links: {
        ...p.links,
        liveUrl: "https://afnoevents.co.uk",
      },
      metrics: [
        { value: "Web", label: "Next.js storefront", id: "a1" },
        { value: "Flutter", label: "iOS & Android client", id: "a2" },
        { value: "Stripe", label: "Ticketing checkout", id: "a3" },
      ],
      features: [
        {
          title: "Cross-Platform Web & Mobile App",
          description: "Next.js 15 web catalog and Flutter mobile app with FCM push notifications.",
          id: "af1",
        },
        {
          title: "Stripe Ticketing & QR Delivery",
          description:
            "Multi-tier checkout with automated transactional email and QR ticket delivery.",
          id: "af2",
        },
        {
          title: "Door Scanner",
          description:
            "Web and mobile QR validator for venue staff, checking tickets against the live API.",
          id: "af3",
        },
        {
          title: "Organiser Dashboard",
          description:
            "Self-service portal for organisers with event management, attendee tracking, and newsletter tools.",
          id: "af4",
        },
      ],
      benefits: [
        {
          benefit:
            "Brings concerts, cultural festivals, and community events onto one ticketing and promotion platform.",
          id: "ab1",
        },
        {
          benefit:
            "Gives organisers self-serve onboarding, sales visibility, and door validation in one workflow.",
          id: "ab2",
        },
      ],
      techStack: [
        { tech: "Next.js 15", id: "at1" },
        { tech: "Flutter", id: "at2" },
        { tech: "Payload CMS 3", id: "at3" },
        { tech: "Stripe", id: "at4" },
        { tech: "FCM Push", id: "at5" },
        { tech: "Tailwind CSS", id: "at6" },
      ],
    };
  }

  if (p.slug === "nepse-analyser") {
    return {
      ...p,
      title: "Nepse Pro — NEPSE Market Data & Analysis Platform",
      description:
        "A NEPSE market-data platform: a Python/FastAPI scraper and Node.js workers ingest live quotes and floor sheets into PostgreSQL and Redis; an Express API streams updates over WebSocket; and the Next.js and React web apps provide charts, technical indicators, broker-flow views, and Gemini-assisted signals. Educational project; not investment advice.",
      links: {
        ...p.links,
        liveUrl: "https://nepse.ratosuryaonline.com",
      },
      metrics: [
        { value: "2 min", label: "Floor-sheet sync", id: "n1" },
        { value: "WS", label: "Live market stream", id: "n2" },
        { value: "Gemini", label: "Assisted signals", id: "n3" },
      ],
      features: [
        {
          title: "Live Market Data Pipeline",
          description:
            "A Python/FastAPI scraper and Node.js workers collect NEPSE quotes and sync floor-sheet rows every two minutes during market hours.",
          id: "nf1",
        },
        {
          title: "Cached API & WebSocket Stream",
          description:
            "An Express API stores normalized data in PostgreSQL, caches hot market summaries in Redis, and pushes live price updates over WebSocket.",
          id: "nf2",
        },
        {
          title: "Technical Charts & Indicators",
          description:
            "Charts support RSI, MACD, Bollinger Bands, SMA/EMA overlays, and VWAP, alongside broker-flow, sector, and stock-screen views.",
          id: "nf3",
        },
        {
          title: "Gemini-Assisted Signals",
          description:
            "Gemini generates BUY/SELL/HOLD labels with confidence, catalyst, and risk notes. Framed as an educational project, not investment advice.",
          id: "nf4",
        },
      ],
      benefits: [
        {
          benefit:
            "Brings live prices, charts, broker flow, and market summaries into one web platform.",
          id: "nb1",
        },
        {
          benefit:
            "Combines deterministic indicators with LLM-generated signal labels and risk notes; educational only, not investment advice.",
          id: "nb2",
        },
      ],
      techStack: [
        { tech: "Python", id: "nt1" },
        { tech: "FastAPI", id: "nt2" },
        { tech: "Node.js", id: "nt3" },
        { tech: "PostgreSQL", id: "nt4" },
        { tech: "Redis", id: "nt5" },
        { tech: "WebSocket", id: "nt6" },
        { tech: "Next.js", id: "nt7" },
        { tech: "React 19", id: "nt8" },
        { tech: "Gemini", id: "nt9" },
      ],
    };
  }

  if (p.slug === "astro-guru") {
    return {
      ...p,
      title: "Astro Guru — Vedic Ephemeris & AI Chart Reasoning",
      description:
        "Vedic astrology PWA built with React and Vite. Uses Swiss Ephemeris for sidereal charts and divisional charts, with transit and dasha views plus an LLM assistant for chart questions. A personal project, not astronomy research.",
      links: {
        ...p.links,
        liveUrl: "https://astro.ratosuryaonline.com",
      },
      metrics: [
        { value: "Charts", label: "Sidereal natal charts", id: "ag1" },
        { value: "LLM", label: "Chart Q&A assistant", id: "ag2" },
        { value: "12 Houses", label: "House calculations", id: "ag3" },
      ],
      features: [
        {
          title: "Sidereal Chart Engine",
          description:
            "Computes planetary longitudes, ascendant, and houses with Swiss Ephemeris (swisseph-wasm), plus 16 divisional (varga) charts.",
          id: "agf1",
        },
        {
          title: "Transits, Panchang & Dashas",
          description:
            "Transit views, Panchang information, and Vimshottari dasha periods support chart exploration.",
          id: "agf2",
        },
        {
          title: "Chart Q&A Assistant",
          description:
            "LLM interface (Qwen, Gemini, and Gemma providers) for conversational chart exploration.",
          id: "agf3",
        },
        {
          title: "Installable PWA",
          description:
            "React 19 and Vite front end with a service worker and local caching; an Express, Prisma, and PostgreSQL API handles charts and AI providers.",
          id: "agf4",
        },
      ],
      benefits: [
        {
          benefit:
            "Turns sidereal ephemeris output into interactive charts, divisional views, and readable explanations.",
          id: "agb1",
        },
        {
          benefit: "Runs as an installable PWA with server-side chart and LLM orchestration.",
          id: "agb2",
        },
      ],
      techStack: [
        { tech: "React 19 + Vite", id: "agt1" },
        { tech: "Swiss Ephemeris (swisseph-wasm)", id: "agt2" },
        { tech: "Express + Prisma", id: "agt3" },
        { tech: "PostgreSQL", id: "agt4" },
        { tech: "Qwen / Gemini / Gemma", id: "agt5" },
      ],
    };
  }

  return p;
}

/**
 * Adds projects that live in code rather than the CMS. For the main tenant the
 * 8848 UI record is also canonical in code so its card, case study, and sitemap
 * entry all agree.
 */
function withStaticProjects(projects: Project[], isAayurt: boolean): Project[] {
  const bySlug = new Map(projects.filter((p) => p.slug).map((p) => [p.slug as string, p]));
  if (!bySlug.has("hermes")) bySlug.set("hermes", HERMES_PROJECT);
  if (isAayurt) bySlug.set("8848-ui", EIGHT_EIGHT_FORTY_EIGHT_PROJECT);
  return [...bySlug.values()];
}

function orderFeaturedProjects(projects: Project[]): Project[] {
  return [...projects].sort((a, b) => {
    const aIndex = FEATURED_PROJECT_SLUGS.indexOf(a.slug || "");
    const bIndex = FEATURED_PROJECT_SLUGS.indexOf(b.slug || "");
    if (aIndex === -1 && bIndex === -1) return 0;
    if (aIndex === -1) return 1;
    if (bIndex === -1) return -1;
    return aIndex - bIndex;
  });
}

export async function getProjects(): Promise<Project[]> {
  const slug = await getSlug().catch(() => "");
  const isAayurt = slug === "aayurtshrestha";

  try {
    const res = await fetch(`${PAYLOAD_API_URL}/projects/by-slug/${slug}`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      return isAayurt ? [HERMES_PROJECT, EIGHT_EIGHT_FORTY_EIGHT_PROJECT] : [HERMES_PROJECT];
    }

    const data: Project[] = await res.json();
    const rows = data
      .filter((p) => p.slug && !EXCLUDED_PROJECT_SLUGS.includes(p.slug))
      .map(enrichProject);

    if (isAayurt) {
      // Curated, ordered list: no duplicate 8848/Hermes rows, no retired
      // "research project" pseudo-entry, and no unlisted legacy projects.
      const featured = rows.filter((p) => FEATURED_PROJECT_SLUGS.includes(p.slug as string));
      return orderFeaturedProjects(withStaticProjects(featured, true));
    }

    // Other tenants keep their CMS ordering; Hermes is still prepended.
    return withStaticProjects(rows, false).sort((a, b) => {
      if (a.slug === "hermes" && b.slug !== "hermes") return -1;
      if (b.slug === "hermes" && a.slug !== "hermes") return 1;
      return 0;
    });
  } catch {
    return isAayurt ? [HERMES_PROJECT, EIGHT_EIGHT_FORTY_EIGHT_PROJECT] : [HERMES_PROJECT];
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  if (EXCLUDED_PROJECT_SLUGS.includes(slug)) {
    return undefined;
  }

  if (slug === "hermes") {
    return HERMES_PROJECT;
  }

  if (slug === "8848-ui") {
    const s = await getSlug().catch(() => "");
    return s === "aayurtshrestha" ? EIGHT_EIGHT_FORTY_EIGHT_PROJECT : undefined;
  }

  try {
    const res = await fetch(`${PAYLOAD_API_URL}/projects/by-slug/${await getSlug()}/${slug}`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      return undefined;
    }

    const project: Project = await res.json();
    return enrichProject(project);
  } catch {
    return undefined;
  }
}

export async function getMedia(id: number | Media): Promise<Media | null> {
  if (typeof id === "object") {
    return id;
  }

  const res = await fetch(`${PAYLOAD_API_URL}/media/${id}`, {
    next: { revalidate: 3600 }, // Cache media longer
  });

  if (!res.ok) {
    console.error(`Failed to fetch media ${id}: ${res.statusText}`);
    return null;
  }

  return res.json();
}

// Helper to get image URL from Media object or ID
export function getImageUrl(media: number | Media | null | undefined, size?: string): string {
  if (!media) return "";
  if (typeof media === "number") return "";

  const sizes = media.sizes as Record<string, { filename?: string | null } | undefined> | null;
  const filename = size && sizes?.[size]?.filename ? sizes[size].filename! : media.filename || "";

  if (!filename) return "";

  return (API + "/admin/api/media/file/" + encodeURIComponent(filename)).replace(
    /([^:]\/)\/+/g,
    "$1",
  );
}

export async function resolveMediaIds(ids: number[]): Promise<Map<number, string>> {
  if (ids.length === 0) return new Map();
  const res = await fetch(
    `${PAYLOAD_API_URL}/media?where[id][in]=${ids.join(",")}&limit=${ids.length}&depth=0`,
    { next: { revalidate: 60 } },
  );
  if (!res.ok) return new Map();
  const data: CollectionResponse<Media> = await res.json();
  const map = new Map<number, string>();
  for (const item of data.docs) {
    if (item.id && item.filename) {
      map.set(Number(item.id), item.filename);
    }
  }
  return map;
}

export function getTenant(tenant: number | Tenant | null | undefined): Tenant | null {
  if (!tenant) return null;
  if (typeof tenant === "number") return null; // Cannot resolve from ID synchronously
  return tenant;
}

export async function getTenantBySlug(): Promise<Tenant | null> {
  try {
    const res = await fetch(`${PAYLOAD_API_URL}/tenants/by-slug/${await getSlug()}`, {
      next: { revalidate: 60 }, // Keep CMS copy changes visible within a minute
    });

    if (!res.ok) {
      console.error(`Failed to fetch tenant ${await getSlug()}: ${res.statusText}`);
      return null;
    }

    const data: Tenant = await res.json();
    return data || null;
  } catch {
    return null;
  }
}

export async function getPosts(): Promise<Post[]> {
  try {
    const res = await fetch(`${PAYLOAD_API_URL}/posts/by-slug/${await getSlug()}`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      return [];
    }
    return res.json();
  } catch {
    return [];
  }
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const res = await fetch(`${PAYLOAD_API_URL}/posts/by-slug/${await getSlug()}/${slug}`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      return null;
    }

    return res.json();
  } catch {
    return null;
  }
}

export async function getGallery(): Promise<Gallery[]> {
  try {
    const res = await fetch(`${PAYLOAD_API_URL}/galleries/by-slug/${await getSlug()}`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      return [];
    }
    return res.json();
  } catch {
    return [];
  }
}
