"use client";

import React, { useState } from "react";
import Link from "next/link";
import styles from "./ProductBento.module.scss";
import { HermesPipeline } from "../pipeline/HermesPipeline";
import { AfnoPipeline } from "../pipeline/AfnoPipeline";
import { SyasyahPipeline } from "../pipeline/SyasyahPipeline";
import { NepsePipeline } from "../pipeline/NepsePipeline";
import { AstroPipeline } from "../pipeline/AstroPipeline";
import { EightEightFortyEightPipeline } from "../pipeline/EightEightFortyEightPipeline";

type Category = "all" | "agents" | "systems" | "web";

interface BentoItem {
  id: string;
  category: Category[];
  spanDesktop: "span1" | "span2";
  title: string;
  badge: string;
  subtitle: string;
  component: React.ReactNode;
  specsLeft: string;
  specsRight: string;
  footerTagline: string;
  caseStudyHref?: string;
  liveUrl?: string;
}

const BENTO_ITEMS: BentoItem[] = [
  {
    id: "hermes",
    category: ["all", "agents"],
    spanDesktop: "span2",
    title: "Hermes — Multi-Agent Engineering Workbench",
    badge: "Agent Tooling",
    subtitle:
      "Experimental workbench exploring DAG task planning, Docker-isolated workers, MCP tooling, and test/lint feedback loops.",
    component: <HermesPipeline />,
    specsLeft: "Design: DAG planning · Docker workers · MCP tools",
    specsRight: "Stack: TypeScript · Docker · Next.js · Node.js",
    footerTagline: "Exploring how agents can plan, execute, and verify software changes.",
    caseStudyHref: "/work/hermes",
  },
  {
    id: "afno",
    category: ["all", "web"],
    spanDesktop: "span1",
    title: "Afno Events",
    badge: "Ticketing & Mobile",
    subtitle:
      "Event ticketing platform for Nepalese diaspora events in Britain, with a Next.js storefront, Flutter app, and live door scanner.",
    component: <AfnoPipeline />,
    specsLeft: "Build: Next.js web · Flutter app · Stripe checkout",
    specsRight: "Stack: Next.js 15 · Flutter · Payload CMS · Stripe",
    footerTagline: "Ticketing, organiser tools, and door validation in one platform.",
    caseStudyHref: "/work/afno-events",
    liveUrl: "https://afnoevents.co.uk",
  },
  {
    id: "8848ui",
    category: ["all", "systems", "web"],
    spanDesktop: "span1",
    title: "8848 UI — Mountain-Inspired Component System",
    badge: "Open Source",
    subtitle:
      "React 19 component library with OKLCH tokens, Radix primitives, agentic UI patterns, and an MCP server.",
    component: <EightEightFortyEightPipeline />,
    specsLeft: "Scope: 40+ components · 7 npm packages · MCP server",
    specsRight: "Stack: React 19 · Tailwind v4 · Radix UI · TypeScript",
    footerTagline: "A component system for dense, agent-aware interfaces.",
    caseStudyHref: "/work/8848-ui",
    liveUrl: "https://8848.aayurtshrestha.com.np",
  },
  {
    id: "syasyah",
    category: ["all", "systems", "web"],
    spanDesktop: "span1",
    title: "Syasyah Samaj",
    badge: "Community Finance / Offline-First",
    subtitle:
      "Multi-tenant billing and accounting for Syasyah Samaj's Ilaka books, with an offline-first React SPA, a Tauri desktop client, and a public community portal.",
    component: <SyasyahPipeline />,
    specsLeft: "Finance: 10 Ilaka books · IndexedDB + SQLite · Trilingual",
    specsRight: "Stack: React 19 · Tauri · Payload CMS 3",
    footerTagline: "Community accounting that keeps working without a network.",
    caseStudyHref: "/work/syasyah-samaj",
    liveUrl: "https://syasyahsamaj.com",
  },
  {
    id: "astro",
    category: ["all", "agents", "web"],
    spanDesktop: "span1",
    title: "Astro Guru",
    badge: "Vedic Astrology",
    subtitle:
      "Vedic astrology app with sidereal chart calculations and an LLM chart Q&A interface.",
    component: <AstroPipeline />,
    specsLeft: "Scope: 12 houses · sidereal calculations · LLM interface",
    specsRight: "Stack: React 19 · Vite · Swiss Ephemeris · Prisma",
    footerTagline: "A personal project combining astrology calculations with an LLM interface.",
    caseStudyHref: "/work/astro-guru",
    liveUrl: "https://astro.ratosuryaonline.com",
  },
  {
    id: "nepse",
    category: ["all", "agents", "web"],
    spanDesktop: "span2",
    title: "Nepse Pro — NEPSE Market Data & Analysis Platform",
    badge: "Market Data",
    subtitle:
      "Live quotes, floor-sheet sync, technical charts, and Gemini-assisted signals. Educational project, not investment advice.",
    component: <NepsePipeline />,
    specsLeft: "Pipeline: 2-min floor-sheet sync · WebSocket streaming · Gemini signals",
    specsRight: "Stack: Python · Node.js · PostgreSQL · Redis · Next.js",
    footerTagline: "Market data tooling with explicit “not investment advice” framing.",
    caseStudyHref: "/work/nepse-analyser",
    liveUrl: "https://nepse.ratosuryaonline.com",
  },
];

export function ProductBento() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredItems = BENTO_ITEMS.filter((item) => item.category.includes(activeCategory));

  return (
    <div className={styles.container}>
      {/* Category Filter Pills */}
      <div className={styles.filterBar}>
        <button
          className={`${styles.filterPill} ${activeCategory === "all" ? styles.active : ""}`}
          onClick={() => setActiveCategory("all")}
        >
          All Systems ({BENTO_ITEMS.length})
        </button>
        <button
          className={`${styles.filterPill} ${activeCategory === "agents" ? styles.active : ""}`}
          onClick={() => setActiveCategory("agents")}
        >
          AI & Data
        </button>
        <button
          className={`${styles.filterPill} ${activeCategory === "systems" ? styles.active : ""}`}
          onClick={() => setActiveCategory("systems")}
        >
          Offline & Systems
        </button>
        <button
          className={`${styles.filterPill} ${activeCategory === "web" ? styles.active : ""}`}
          onClick={() => setActiveCategory("web")}
        >
          Web & Mobile
        </button>
      </div>

      {/* Responsive Bento Grid */}
      <div className={styles.bentoGrid}>
        {filteredItems.map((item) => {
          // In filtered views with fewer items, let them expand naturally
          const spanClass =
            activeCategory === "all"
              ? item.spanDesktop === "span2"
                ? styles.span2
                : styles.span1
              : styles.span2;

          return (
            <div key={item.id} className={`${styles.card} ${spanClass}`}>
              {/* Card Header */}
              <div className={styles.cardHeader}>
                <div className={styles.cardMeta}>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardSubtitle}>{item.subtitle}</p>
                </div>
                <span className={styles.badge}>{item.badge}</span>
              </div>

              {/* Embedded Visual Simulator / Component */}
              <div className={styles.visualContainer}>{item.component}</div>

              {/* Specifications Strip */}
              <div className={styles.specsBar}>
                <span style={{ color: "var(--neutral-on-background-weak)" }}>{item.specsLeft}</span>
                <span style={{ fontWeight: 600, color: "var(--neutral-on-background-strong)" }}>
                  {item.specsRight}
                </span>
              </div>

              {/* Card Footer */}
              <div className={styles.cardFooter}>
                <span style={{ fontSize: "11px", color: "var(--neutral-on-background-weak)" }}>
                  {item.footerTagline}
                </span>

                <div className={styles.actionLinks}>
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.actionLink}
                    >
                      Live App ↗
                    </a>
                  )}
                  {item.caseStudyHref && (
                    <Link href={item.caseStudyHref} className={styles.actionLinkBrand}>
                      Read case study →
                    </Link>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
