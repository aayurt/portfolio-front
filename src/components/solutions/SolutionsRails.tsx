"use client";

import React from "react";
import styles from "./SolutionsRails.module.scss";
interface PatternData {
  id: string;
  num: string;
  title: string;
  category: string;
  problem: string;
  pattern: string;
  metric: string;
  stack: string[];
  appliedIn: string;
  slug?: string;
}

const DEFAULT_PATTERNS: PatternData[] = [
  {
    id: "multi-tenant-saas",
    num: "PATTERN 01",
    title: "Multi-Tenant Event Platforms",
    category: "Platform Architecture",
    problem:
      "Organisers and door staff need role-specific dashboards without running a separate deployment for every event.",
    pattern:
      "Afno Events supports organiser, door, and admin roles, with tenant-scoped event management and live ticket check-in. The site itself runs on a multi-tenant Payload admin.",
    metric: "Role-based dashboards · Tenant-scoped events",
    stack: ["Next.js 15", "Payload CMS 3", "PostgreSQL"],
    appliedIn: "Afno Events",
    slug: "multi-tenant-saas-platforms",
  },
  {
    id: "ai-automation-pipelines",
    num: "PATTERN 02",
    title: "LLM & Data Pipelines",
    category: "Applied AI",
    problem:
      "Market data arrives from fragmented feeds, and turning it into timely, explainable analysis is slow and inconsistent.",
    pattern:
      "Nepse Pro ingests NEPSE quotes and floor sheets into PostgreSQL and Redis, streams updates over WebSocket, computes RSI, MACD, and Bollinger indicators, and uses Gemini for labelled signals with risk notes. Scoped as educational, not investment advice.",
    metric: "2-min floor-sheet sync · WebSocket · Gemini signals",
    stack: ["Python", "Node.js", "PostgreSQL", "Redis", "Gemini"],
    appliedIn: "Nepse Pro",
    slug: "ai-automation-pipelines",
  },
  {
    id: "cross-platform-mobile",
    num: "PATTERN 03",
    title: "Offline-First & Cross-Platform",
    category: "Web & Mobile",
    problem:
      "Connectivity gaps at collection sites can stop work exactly when records need to be captured.",
    pattern:
      "Syasyah Samaj pairs an IndexedDB-backed React SPA with an outbox sync layer, plus a Tauri desktop client with SQLite storage. Afno Events pairs a Next.js storefront and Flutter app with a live door scanner.",
    metric: "IndexedDB + SQLite · Outbox sync",
    stack: ["React 19", "IndexedDB", "Tauri", "Flutter", "Payload CMS 3"],
    appliedIn: "Syasyah Samaj, Afno Events",
    slug: "cross-platform-mobile-development",
  },
];

export const SolutionsRails: React.FC = () => {
  const patterns = DEFAULT_PATTERNS;

  return (
    <div className={styles.container}>
      {patterns.map((item) => (
        <div key={item.id} className={styles.rail}>
          <div className={styles.railDomain}>
            <span className={styles.railNum}>{item.num}</span>
            <h3 className={styles.railTitle}>{item.title}</h3>
            <span className={styles.railBadge}>{item.category}</span>
          </div>

          <div className={styles.railBody}>
            <div className={styles.railRow}>
              <span className={styles.railLabel}>Problem</span>
              <span className={styles.railDesc}>{item.problem}</span>
            </div>
            <div className={styles.railRow}>
              <span className={styles.railLabel}>Pattern</span>
              <span className={`${styles.railDesc} ${styles.railDescStrong}`}>{item.pattern}</span>
            </div>
            <div className={styles.railRow}>
              <span className={styles.railLabel}>Applied</span>
              <span className={styles.appliedPill}>
                <span>↳</span> {item.appliedIn}
              </span>
            </div>
          </div>

          <div className={styles.railAside}>
            <span className={styles.railMetric}>{item.metric}</span>
            <div className={styles.railTags}>
              {item.stack.map((tech) => (
                <span key={tech} className={styles.railTag}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
