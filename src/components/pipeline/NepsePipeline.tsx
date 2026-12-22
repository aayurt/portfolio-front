"use client";

import React, { useState } from "react";

interface NodeDetail {
  title: string;
  role: string;
  desc: string;
  tech: string[];
  metrics: string;
}

const NEP_NODES: Record<string, NodeDetail> = {
  scraper: {
    title: "1. Market Data Ingestion",
    role: "Scraper & Scheduled Sync",
    desc: "A Python/FastAPI scraper fetches NEPSE quotes and floor sheets; Node.js workers sync floor-sheet rows every two minutes during market hours.",
    tech: ["Python", "FastAPI", "Scrapling", "Node.js workers"],
    metrics: "Live quotes · 2-min floor-sheet sync",
  },
  etl: {
    title: "2. Storage, Cache & Streaming",
    role: "Market Data API",
    desc: "An Express API stores normalized market data in PostgreSQL, caches hot market summaries in Redis, and broadcasts live updates over WebSocket.",
    tech: ["PostgreSQL", "Redis", "WebSocket", "Express"],
    metrics: "Postgres · Redis · WebSocket",
  },
  ai: {
    title: "3. Technical Analysis & Gemini Signals",
    role: "Indicators & AI Analysis",
    desc: "Charts support RSI, MACD, Bollinger Bands, SMA/EMA overlays, and VWAP. Gemini generates BUY/SELL/HOLD labels with confidence, catalyst, and risk notes; output is educational, not investment advice.",
    tech: ["RSI", "MACD", "Bollinger Bands", "Gemini"],
    metrics: "Indicators · Gemini signals",
  },
  client: {
    title: "4. Public Site & Admin",
    role: "Next.js + React UI",
    desc: "A Next.js/Payload public site offers dashboard, stock, chart, watchlist, broker, mutual-fund, and merger views, with a separate React admin for operations.",
    tech: ["Next.js", "Payload CMS", "React 19", "TanStack Query"],
    metrics: "Public site · Admin panel",
  },
};

export function NepsePipeline() {
  const [activeNode, setActiveNode] = useState<string>("ai");
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [activeStep, setActiveStep] = useState<number>(2);

  const handleSimulate = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    const steps = ["scraper", "etl", "ai", "client"];
    let curr = 0;
    const interval = setInterval(() => {
      if (curr < steps.length) {
        setActiveNode(steps[curr]);
        setActiveStep(curr);
        curr++;
      } else {
        clearInterval(interval);
        setIsSimulating(false);
      }
    }, 850);
  };

  const curr = NEP_NODES[activeNode] || NEP_NODES.ai;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        borderRadius: "14px",
        overflow: "hidden",
        border: "1px solid var(--neutral-border-weak, rgba(128, 128, 128, 0.2))",
        background: "var(--neutral-background-weak, rgba(128, 128, 128, 0.04))",
        fontSize: "13px",
      }}
    >
      {/* Top Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 16px",
          borderBottom: "1px solid var(--neutral-border-weak, rgba(128, 128, 128, 0.15))",
          background: "var(--neutral-background-medium, rgba(128, 128, 128, 0.06))",
          flexWrap: "wrap",
          gap: "8px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "#10b981",
              boxShadow: "0 0 8px #10b981",
            }}
          />
          <span
            style={{
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--neutral-on-background-strong)",
            }}
          >
            NEPSE PRO · MARKET DATA & AI PIPELINE
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <a
            href="https://nepse.ratosuryaonline.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: "10.5px",
              color: "#10b981",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            nepse.ratosuryaonline.com ↗
          </a>
          <button
            onClick={handleSimulate}
            disabled={isSimulating}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              padding: "4px 10px",
              fontSize: "11px",
              fontWeight: 600,
              borderRadius: "6px",
              border: "1px solid #10b981",
              background: isSimulating ? "rgba(16, 185, 129, 0.25)" : "rgba(16, 185, 129, 0.1)",
              color: "#10b981",
              cursor: isSimulating ? "not-allowed" : "pointer",
              transition: "all 0.15s ease",
            }}
          >
            {isSimulating ? "Previewing..." : "▶ Preview Flow"}
          </button>
        </div>
      </div>

      {/* SVG Pipeline Canvas */}
      <div style={{ position: "relative", width: "100%", padding: "14px 10px 4px" }}>
        <svg viewBox="0 0 540 130" style={{ width: "100%", height: "auto", overflow: "visible" }}>
          <defs>
            <linearGradient id="nepseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="50%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>

          {/* Connectors */}
          <line
            x1="120"
            y1="50"
            x2="155"
            y2="50"
            stroke={
              activeStep >= 1 ? "#10b981" : "var(--neutral-border-weak, rgba(128,128,128,0.3))"
            }
            strokeWidth="2"
            strokeDasharray={activeStep >= 1 ? "none" : "3 3"}
          />
          <line
            x1="255"
            y1="50"
            x2="290"
            y2="50"
            stroke={
              activeStep >= 2 ? "#10b981" : "var(--neutral-border-weak, rgba(128,128,128,0.3))"
            }
            strokeWidth="2"
            strokeDasharray={activeStep >= 2 ? "none" : "3 3"}
          />
          <line
            x1="390"
            y1="50"
            x2="425"
            y2="50"
            stroke={
              activeStep >= 3 ? "#10b981" : "var(--neutral-border-weak, rgba(128,128,128,0.3))"
            }
            strokeWidth="2"
            strokeDasharray={activeStep >= 3 ? "none" : "3 3"}
          />

          {/* Dotted Telemetry Arc */}
          <path
            d="M 470 85 C 470 120, 200 120, 200 85"
            stroke="url(#nepseGrad)"
            strokeWidth="1.5"
            strokeDasharray="4 3"
            fill="none"
          />
          <text
            x="335"
            y="118"
            fill="var(--neutral-on-background-weak)"
            fontSize="8.5"
            textAnchor="middle"
            fontFamily="monospace"
          >
            ↺ 2-Minute Floor-Sheet Sync During Market Hours
          </text>

          {/* NODE 1: Scraper */}
          <g
            onClick={() => setActiveNode("scraper")}
            style={{ cursor: "pointer" }}
            transform="translate(15, 10)"
          >
            <rect
              width="105"
              height="75"
              rx="10"
              fill={
                activeNode === "scraper"
                  ? "rgba(6, 182, 212, 0.18)"
                  : "var(--neutral-background-weak, rgba(128, 128, 128, 0.05))"
              }
              stroke={
                activeNode === "scraper"
                  ? "#06b6d4"
                  : "var(--neutral-border-weak, rgba(128, 128, 128, 0.2))"
              }
              strokeWidth={activeNode === "scraper" ? "2" : "1"}
            />
            <text x="52" y="24" fill="#06b6d4" fontSize="14" textAnchor="middle">
              🕷️
            </text>
            <text
              x="52"
              y="42"
              fill="var(--neutral-on-background-strong)"
              fontSize="11"
              fontWeight="700"
              textAnchor="middle"
            >
              Python Scraper
            </text>
            <text
              x="52"
              y="56"
              fill="var(--neutral-on-background-weak)"
              fontSize="8.5"
              textAnchor="middle"
            >
              FastAPI · Scrapling
            </text>
            <rect x="14" y="61" width="77" height="12" rx="3" fill="rgba(6, 182, 212, 0.2)" />
            <text x="52" y="70" fill="#06b6d4" fontSize="7.5" fontWeight="600" textAnchor="middle">
              Quotes &amp; Floor Sheets
            </text>
          </g>

          {/* NODE 2: Timeseries ETL */}
          <g
            onClick={() => setActiveNode("etl")}
            style={{ cursor: "pointer" }}
            transform="translate(155, 10)"
          >
            <rect
              width="100"
              height="75"
              rx="10"
              fill={
                activeNode === "etl"
                  ? "rgba(16, 185, 129, 0.18)"
                  : "var(--neutral-background-weak, rgba(128, 128, 128, 0.05))"
              }
              stroke={
                activeNode === "etl"
                  ? "#10b981"
                  : "var(--neutral-border-weak, rgba(128, 128, 128, 0.2))"
              }
              strokeWidth={activeNode === "etl" ? "2" : "1"}
            />
            <text x="50" y="24" fill="#10b981" fontSize="14" textAnchor="middle">
              ⚡
            </text>
            <text
              x="50"
              y="42"
              fill="var(--neutral-on-background-strong)"
              fontSize="11"
              fontWeight="700"
              textAnchor="middle"
            >
              Data &amp; Streaming
            </text>
            <text
              x="50"
              y="56"
              fill="var(--neutral-on-background-weak)"
              fontSize="8.5"
              textAnchor="middle"
            >
              Postgres · Redis · WS
            </text>
            <rect x="18" y="61" width="64" height="12" rx="3" fill="rgba(16, 185, 129, 0.2)" />
            <text x="50" y="70" fill="#10b981" fontSize="7.5" fontWeight="600" textAnchor="middle">
              Express API
            </text>
          </g>

          {/* NODE 3: AI Engine */}
          <g
            onClick={() => setActiveNode("ai")}
            style={{ cursor: "pointer" }}
            transform="translate(290, 10)"
          >
            <rect
              width="100"
              height="75"
              rx="10"
              fill={
                activeNode === "ai"
                  ? "rgba(139, 92, 246, 0.18)"
                  : "var(--neutral-background-weak, rgba(128, 128, 128, 0.05))"
              }
              stroke={
                activeNode === "ai"
                  ? "#8b5cf6"
                  : "var(--neutral-border-weak, rgba(128, 128, 128, 0.2))"
              }
              strokeWidth={activeNode === "ai" ? "2" : "1"}
            />
            <text x="50" y="24" fill="#8b5cf6" fontSize="14" textAnchor="middle">
              🤖
            </text>
            <text
              x="50"
              y="42"
              fill="var(--neutral-on-background-strong)"
              fontSize="11"
              fontWeight="700"
              textAnchor="middle"
            >
              Gemini Analysis
            </text>
            <text
              x="50"
              y="56"
              fill="var(--neutral-on-background-weak)"
              fontSize="8.5"
              textAnchor="middle"
            >
              Signals &amp; Risk Notes
            </text>
            <rect x="15" y="61" width="70" height="12" rx="3" fill="rgba(139, 92, 246, 0.2)" />
            <text x="50" y="70" fill="#8b5cf6" fontSize="7.5" fontWeight="600" textAnchor="middle">
              RSI · MACD · BB
            </text>
          </g>

          {/* NODE 4: Client Terminal */}
          <g
            onClick={() => setActiveNode("client")}
            style={{ cursor: "pointer" }}
            transform="translate(425, 10)"
          >
            <rect
              width="100"
              height="75"
              rx="10"
              fill={
                activeNode === "client"
                  ? "rgba(234, 88, 12, 0.18)"
                  : "var(--neutral-background-weak, rgba(128, 128, 128, 0.05))"
              }
              stroke={
                activeNode === "client"
                  ? "#ea580c"
                  : "var(--neutral-border-weak, rgba(128, 128, 128, 0.2))"
              }
              strokeWidth={activeNode === "client" ? "2" : "1"}
            />
            <text x="50" y="24" fill="#ea580c" fontSize="14" textAnchor="middle">
              📈
            </text>
            <text
              x="50"
              y="42"
              fill="var(--neutral-on-background-strong)"
              fontSize="11"
              fontWeight="700"
              textAnchor="middle"
            >
              Nepse Pro
            </text>
            <text
              x="50"
              y="56"
              fill="var(--neutral-on-background-weak)"
              fontSize="8.5"
              textAnchor="middle"
            >
              Next.js + React
            </text>
            <rect x="15" y="61" width="70" height="12" rx="3" fill="rgba(234, 88, 12, 0.2)" />
            <text x="50" y="70" fill="#ea580c" fontSize="7.5" fontWeight="600" textAnchor="middle">
              Public Site &amp; Admin
            </text>
          </g>
        </svg>
      </div>

      {/* Node Context Tray */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 16px",
          borderTop: "1px solid var(--neutral-border-weak, rgba(128, 128, 128, 0.15))",
          background: "var(--neutral-background-medium, rgba(128, 128, 128, 0.05))",
          flexWrap: "wrap",
          gap: "8px",
        }}
      >
        <div style={{ maxWidth: "400px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "3px" }}>
            <span
              style={{
                fontWeight: 700,
                color: "var(--neutral-on-background-strong)",
                fontSize: "12px",
              }}
            >
              {curr.title}
            </span>
            <span
              style={{
                fontSize: "9.5px",
                padding: "1px 6px",
                borderRadius: "4px",
                background: "rgba(16, 185, 129, 0.15)",
                color: "#10b981",
                fontWeight: 600,
              }}
            >
              {curr.role}
            </span>
          </div>
          <p
            style={{
              margin: 0,
              fontSize: "11px",
              color: "var(--neutral-on-background-weak)",
              lineHeight: 1.4,
            }}
          >
            {curr.desc}
          </p>
        </div>

        <div
          style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "5px" }}
        >
          <div
            style={{ display: "flex", gap: "4px", flexWrap: "wrap", justifyContent: "flex-end" }}
          >
            {curr.tech.map((t) => (
              <span
                key={t}
                style={{
                  fontSize: "9.5px",
                  padding: "2px 6px",
                  borderRadius: "4px",
                  background: "var(--neutral-background-weak, rgba(128, 128, 128, 0.1))",
                  border: "1px solid var(--neutral-border-weak, rgba(128, 128, 128, 0.2))",
                  color: "var(--neutral-on-background-strong)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
          <span style={{ fontSize: "10px", fontWeight: 700, color: "#10b981" }}>
            ⚡ {curr.metrics}
          </span>
        </div>
      </div>

      <div
        style={{
          padding: "8px 16px",
          borderTop: "1px solid var(--neutral-border-weak, rgba(128, 128, 128, 0.15))",
          fontSize: "10px",
          color: "var(--neutral-on-background-weak)",
        }}
      >
        Illustrative pipeline view. Educational project; not investment advice.
      </div>
    </div>
  );
}
