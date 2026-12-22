"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button, Column, Heading, Row, Text } from "@once-ui-system/core";
import styles from "./SystemsCatalog.module.scss";

import { HermesPipeline } from "@/components/pipeline/HermesPipeline";
import { AfnoPipeline } from "@/components/pipeline/AfnoPipeline";
import { SyasyahPipeline } from "@/components/pipeline/SyasyahPipeline";
import { NepsePipeline } from "@/components/pipeline/NepsePipeline";
import { AstroPipeline } from "@/components/pipeline/AstroPipeline";
import { EightEightFortyEightPipeline } from "@/components/pipeline/EightEightFortyEightPipeline";

interface SystemItem {
  id: string;
  slug: string;
  category: "ai" | "platforms" | "fintech" | "astrology" | "developer-tooling";
  badge: string;
  title: string;
  role: string;
  description: string;
  metrics: { value: string; label: string }[];
  stack: string[];
  liveUrl?: string;
  caseStudyUrl: string;
  visual: React.ReactNode;
}

export function SystemsCatalog() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  // Curated systems with deliberately modest, verifiable descriptions.
  const systems: SystemItem[] = [
    {
      id: "hermes",
      slug: "hermes",
      category: "ai",
      badge: "AGENT TOOLING",
      title: "Hermes",
      role: "Creator & Lead Engineer",
      description:
        "Experimental multi-agent workbench exploring DAG-based task planning, Docker-isolated workers, MCP tooling, and test/lint feedback loops.",
      metrics: [
        { value: "DAG", label: "Task planning" },
        { value: "Docker", label: "Isolated workers" },
        { value: "MCP", label: "Tool integration" },
      ],
      stack: ["TypeScript", "Docker", "MCP", "Next.js", "Node.js"],
      caseStudyUrl: "/work/hermes",
      visual: <HermesPipeline />,
    },
    {
      id: "afno-events",
      slug: "afno-events",
      category: "platforms",
      badge: "EVENT TICKETING",
      title: "Afno Events",
      role: "Software Engineer",
      description:
        "Event ticketing platform for Nepalese diaspora events in Britain, with a Next.js storefront, Flutter app, Stripe checkout, QR tickets, and a live door scanner.",
      metrics: [
        { value: "Web + Mobile", label: "Next.js + Flutter" },
        { value: "Stripe", label: "Checkout" },
        { value: "Live", label: "Door validation" },
      ],
      stack: ["Next.js 15", "Flutter 3", "PostgreSQL", "Stripe"],
      liveUrl: "https://afnoevents.co.uk",
      caseStudyUrl: "/work/afno-events",
      visual: <AfnoPipeline />,
    },
    {
      id: "syasyah-samaj",
      slug: "syasyah-samaj",
      category: "platforms",
      badge: "COMMUNITY FINANCE",
      title: "Syasyah Samaj (स्यस्यः समाज)",
      role: "Software Engineer",
      description:
        "Multi-tenant billing and accounting for Syasyah Samaj's Ilaka books, with an offline-first React SPA, a Tauri desktop client, and a public community portal.",
      metrics: [
        { value: "10", label: "Ilaka books" },
        { value: "3", label: "Languages" },
        { value: "IndexedDB", label: "Offline store" },
      ],
      stack: ["React 19", "IndexedDB", "Payload CMS 3", "Tauri"],
      liveUrl: "https://syasyahsamaj.com",
      caseStudyUrl: "/work/syasyah-samaj",
      visual: <SyasyahPipeline />,
    },
    {
      id: "nepse-analyser",
      slug: "nepse-analyser",
      category: "fintech",
      badge: "MARKET DATA",
      title: "Nepse Pro",
      role: "Software Engineer",
      description:
        "NEPSE market-data platform with live prices, charts, technical indicators, broker-flow views, and Gemini-assisted signals. Educational project; not investment advice.",
      metrics: [
        { value: "2 min", label: "Floor-sheet sync" },
        { value: "WS", label: "Live market stream" },
        { value: "Gemini", label: "Assisted signals" },
      ],
      stack: ["Python", "Node.js", "PostgreSQL", "Redis", "Next.js"],
      liveUrl: "https://nepse.ratosuryaonline.com",
      caseStudyUrl: "/work/nepse-analyser",
      visual: <NepsePipeline />,
    },
    {
      id: "8848-ui",
      slug: "8848-ui",
      category: "developer-tooling",
      badge: "OPEN SOURCE",
      title: "8848 UI",
      role: "Creator & Maintainer",
      description:
        "Open-source React 19 component system with 40+ components, OKLCH tokens, a shadcn-compatible registry, and an MCP server.",
      metrics: [
        { value: "40+", label: "Components" },
        { value: "7 pkgs", label: "npm Packages" },
        { value: "MCP", label: "AI Server" },
      ],
      stack: ["React 19", "Tailwind CSS v4", "Radix UI", "OKLCH", "MCP"],
      liveUrl: "https://8848.aayurtshrestha.com.np",
      caseStudyUrl: "/work/8848-ui",
      visual: <EightEightFortyEightPipeline />,
    },
    {
      id: "astro-guru",
      slug: "astro-guru",
      category: "astrology",
      badge: "VEDIC ASTROLOGY",
      title: "Astro Guru",
      role: "Full-Stack Developer",
      description:
        "Vedic astrology app computing sidereal charts and houses with an LLM interface. A personal project, not astronomy research.",
      metrics: [
        { value: "12", label: "Houses" },
        { value: "Sidereal", label: "Ephemeris" },
        { value: "LLM", label: "Chart Q&A" },
      ],
      stack: ["React 19", "Vite", "Swiss Ephemeris", "Prisma"],
      liveUrl: "https://astro.ratosuryaonline.com",
      caseStudyUrl: "/work/astro-guru",
      visual: <AstroPipeline />,
    },
  ];

  const categories = [
    { key: "all", label: "All Systems", count: 6 },
    { key: "ai", label: "Agent Tooling", count: 1 },
    { key: "platforms", label: "Platforms", count: 2 },
    { key: "fintech", label: "Market Data", count: 1 },
    { key: "astrology", label: "Astrology", count: 1 },
    { key: "developer-tooling", label: "Open Source", count: 1 },
  ];

  const filteredSystems =
    activeCategory === "all" ? systems : systems.filter((s) => s.category === activeCategory);

  return (
    <div className={styles.container}>
      {/* FILTER BAR */}
      <div className={styles.filterBar}>
        {categories.map((cat) => (
          <button
            key={cat.key}
            type="button"
            className={`${styles.filterPill} ${activeCategory === cat.key ? styles.active : ""}`}
            onClick={() => setActiveCategory(cat.key)}
          >
            {cat.label} ({cat.count})
          </button>
        ))}
      </div>

      {/* 2-COLUMN CATALOG GRID */}
      <div className={styles.catalogGrid}>
        {filteredSystems.map((item) => (
          <div key={item.id} className={styles.card}>
            {/* Visual Container */}
            <div className={styles.cardVisual}>
              <span className={styles.cardBadge}>{item.badge}</span>
              {item.visual}
            </div>

            {/* Content Body */}
            <div className={styles.cardBody}>
              <div className={styles.titleRow}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <span className={styles.cardRole}>{item.role}</span>
              </div>

              <p className={styles.cardDesc}>{item.description}</p>

              {/* Metrics Rail */}
              <div className={styles.metricsRail}>
                {item.metrics.map((m, idx) => (
                  <div key={idx}>
                    <div className={styles.metricVal}>{m.value}</div>
                    <div className={styles.metricLbl}>{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Stack Pills */}
              <div className={styles.stackRow}>
                {item.stack.map((t, idx) => (
                  <span key={idx} className={styles.tag}>
                    {t}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className={styles.actionRow}>
                {item.liveUrl && (
                  <Button
                    href={item.liveUrl}
                    target="_blank"
                    variant="secondary"
                    size="s"
                    suffixIcon="arrowUpRight"
                    label="Live site"
                    fillWidth
                  />
                )}
                <Button
                  href={item.caseStudyUrl}
                  variant="primary"
                  size="s"
                  suffixIcon="arrowRight"
                  label="Read case study"
                  fillWidth
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
