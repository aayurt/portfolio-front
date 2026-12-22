"use client";

import React from "react";
import Link from "next/link";
import styles from "./RecruiterDossier.module.scss";

interface RecruiterDossierProps {
  email?: string;
  githubUrl?: string;
  linkedinUrl?: string;
}

export function RecruiterDossier({
  email = "aayurtshrestha@gmail.com",
  githubUrl = "https://github.com/aayurt",
  linkedinUrl = "https://www.linkedin.com/in/aayurt-shrestha/",
}: RecruiterDossierProps) {
  return (
    <div className={styles.dossierContainer}>
      {/* Header bar */}
      <div className={styles.headerRow}>
        <div className={styles.titleArea}>
          <span className={styles.dossierBadge}>PROFILE SNAPSHOT</span>
          <h2 className={styles.dossierTitle}>
            Software Engineer · Applied AI &amp; Production Systems
          </h2>
        </div>
        <div className={styles.statusPill}>
          <span className={styles.statusDot} />
          <span>OPEN TO RESEARCH &amp; ENGINEERING</span>
        </div>
      </div>

      {/* 4-Column Technical Metrics */}
      <div className={styles.metricsGrid}>
        <div className={styles.metricBlock}>
          <span className={styles.metricIndex}>01 / SYSTEMS</span>
          <div className={styles.metricName}>Production Platforms</div>
          <p className={styles.metricDetail}>
            Next.js, React, Payload CMS, PostgreSQL, offline-first web apps, and Flutter mobile
            clients.
          </p>
        </div>

        <div className={styles.metricBlock}>
          <span className={styles.metricIndex}>02 / APPLIED AI</span>
          <div className={styles.metricName}>Agentic Systems</div>
          <p className={styles.metricDetail}>
            DAG-based task planning with Docker-isolated workers, MCP tooling, and test/lint
            feedback loops.
          </p>
        </div>

        <div className={styles.metricBlock}>
          <span className={styles.metricIndex}>03 / RESEARCH</span>
          <div className={styles.metricName}>Reliable Agentic Software</div>
          <p className={styles.metricDetail}>
            Independent notes on verification, evaluation, and human oversight for autonomous code
            changes and clinical AI.
          </p>
        </div>

        <div className={styles.metricBlock}>
          <span className={styles.metricIndex}>04 / CORE STACK</span>
          <div className={styles.metricName}>Full-Stack &amp; Infrastructure</div>
          <p className={styles.metricDetail}>
            TypeScript, React/Next.js, Flutter, Docker, Payload CMS, PostgreSQL, Nginx, and Linux
            VPS deployment.
          </p>
        </div>
      </div>

      {/* Quick Actions Row */}
      <div className={styles.actionsRow}>
        <div className={styles.specsNote}>
          Kathmandu (UTC+5:45) · Remote / Relocation · Full-Time or PhD
        </div>

        <div className={styles.buttonGroup}>
          <a
            href={`mailto:${email}?subject=${encodeURIComponent("Research or Engineering Inquiry")}`}
            className={styles.primaryBtn}
          >
            ✉ Email Directly
          </a>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondaryBtn}
          >
            GitHub ↗
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondaryBtn}
          >
            LinkedIn ↗
          </a>
          <Link href="/academic" className={styles.secondaryBtn}>
            Academic CV &amp; Research →
          </Link>
        </div>
      </div>
    </div>
  );
}
