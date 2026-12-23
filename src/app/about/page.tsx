import React from "react";
import { baseURL, person } from "@/resources";
import {
  Avatar,
  Button,
  Column,
  Heading,
  Meta,
  Row,
  Schema,
  SmartLink,
  Tag,
  Text,
} from "@once-ui-system/core";
import styles from "@/components/about/about.module.scss";
import { getImageUrl, getTenantBySlug } from "@/utils/payload";

const PAGE_DESCRIPTION =
  "Software engineer and independent researcher working on reliable agentic systems, web platforms, and applied AI.";
const OG_IMAGE = "/images/og/preview.png";

export async function generateMetadata() {
  const tenant = await getTenantBySlug();
  const title = `About – ${tenant?.name || person.name}`;

  return Meta.generate({
    title,
    description: PAGE_DESCRIPTION,
    baseURL: baseURL,
    image: OG_IMAGE,
    path: "/about",
  });
}

export default async function About() {
  const tenant = await getTenantBySlug();
  const cvUrl = tenant?.cv ? getImageUrl(tenant.cv) : person.resume || null;
  const cvRequestHref = `mailto:${person.email}?subject=${encodeURIComponent("CV request — Aayurt Shrestha")}`;

  const name = tenant?.name || person.name;
  const avatarUrl = getImageUrl(tenant?.avatar) || person.avatar;

  return (
    <Column fillWidth maxWidth="l" paddingY="12" horizontal="center">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={`About – ${name}`}
        description={PAGE_DESCRIPTION}
        path={"/about"}
        image={OG_IMAGE}
        author={{
          name: name,
          url: `${baseURL}/about`,
          image: avatarUrl,
        }}
      />

      <div className={styles.container}>
        {/* LEFT STICKY SIDEBAR */}
        <aside className={styles.sidebar}>
          {/* Identity & Profile Card */}
          <div className={styles.profileCard}>
            <Avatar
              src={avatarUrl}
              size="xl"
              aria-label={name}
              style={{
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
              }}
            />

            <Column fillWidth gap="4" horizontal="center">
              <Heading as="h2" variant="heading-strong-l">
                {name}
              </Heading>
              <Text variant="label-default-s" onBackground="neutral-weak">
                Software Engineer
              </Text>
            </Column>

            <div className={styles.statusPill}>
              <span className={styles.statusDot} />
              <span>Open to PhD, research &amp; engineering roles</span>
            </div>

            <div className={styles.sidebarActions}>
              <Button
                href={cvUrl || cvRequestHref}
                target={cvUrl ? "_blank" : undefined}
                variant="primary"
                prefixIcon="document"
                label={cvUrl ? "Download CV (PDF)" : "CV available on request"}
                size="m"
                fillWidth
              />
              <Button
                href="mailto:aayurtshrestha@gmail.com"
                variant="secondary"
                prefixIcon="arrowRight"
                label="Get in Touch"
                size="m"
                fillWidth
              />
            </div>

            <div className={styles.sidebarMetaList}>
              <div className={styles.metaRow}>
                <span className={styles.metaKey}>Location</span>
                <span className={styles.metaVal}>Kathmandu, Nepal</span>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaKey}>Timezone</span>
                <span className={styles.metaVal}>UTC+5:45 (Asia/KTM)</span>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaKey}>Experience</span>
                <span className={styles.metaVal}>Software engineering since 2019</span>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaKey}>Languages</span>
                <span className={styles.metaVal}>English, Nepali, Newar</span>
              </div>
            </div>

            {/* Social Links Row */}
            <Row gap="8" wrap horizontal="center" fillWidth paddingTop="8">
              {tenant?.socialMedia?.linkedin && (
                <Button
                  href={tenant.socialMedia.linkedin}
                  target="_blank"
                  prefixIcon="linkedin"
                  size="s"
                  variant="tertiary"
                  aria-label="LinkedIn"
                />
              )}
              {tenant?.socialMedia?.github && (
                <Button
                  href={tenant.socialMedia.github}
                  target="_blank"
                  prefixIcon="github"
                  size="s"
                  variant="tertiary"
                  aria-label="GitHub"
                />
              )}
              {tenant?.socialMedia?.instagram && (
                <Button
                  href={tenant.socialMedia.instagram}
                  target="_blank"
                  prefixIcon="instagram"
                  size="s"
                  variant="tertiary"
                  aria-label="Instagram"
                />
              )}
            </Row>
          </div>

          {/* Sticky Table of Contents Card */}
          <nav className={styles.tocCard}>
            <span className={styles.tocTitle}>Page Navigation</span>
            <a href="#overview" className={styles.tocLink}>
              <Text variant="label-default-s">01. Overview & Philosophy</Text>
            </a>
            <a href="#competencies" className={styles.tocLink}>
              <Text variant="label-default-s">02. Systems Competencies</Text>
            </a>
            <a href="#experience" className={styles.tocLink}>
              <Text variant="label-default-s">03. Work Experience</Text>
            </a>
            <a href="#education" className={styles.tocLink}>
              <Text variant="label-default-s">04. Education</Text>
            </a>
            <a href="#research" className={styles.tocLink}>
              <Text variant="label-default-s">05. Research Notes</Text>
            </a>
          </nav>
        </aside>

        {/* RIGHT MAIN CONTENT */}
        <main className={styles.mainContent}>
          {/* 01. Overview */}
          <Column id="overview" fillWidth gap="m">
            <Heading as="h1" variant="display-strong-m">
              Software engineer working on reliable agentic systems, web platforms, and applied AI.
            </Heading>
            <Text
              variant="body-default-l"
              onBackground="neutral-weak"
              style={{ lineHeight: "1.65" }}
            >
              I am a software engineer with independent research interests in reliable agentic
              systems, web platforms, and applied AI. Since 2019, I have worked on multi-tenant
              recruitment platforms, offline-first community accounting and portal software for
              Newar communities in Lalitpur, and independent projects in agent tooling and design
              systems.
            </Text>
            <Text
              variant="body-default-l"
              onBackground="neutral-weak"
              style={{ lineHeight: "1.65" }}
            >
              My current research interests center on making agent systems more reliable: tests and
              lint gates, sandboxed execution, and human-in-the-loop oversight. I approach these
              questions as a software engineer, by building and testing mechanisms.
            </Text>
          </Column>

          {/* 02. Systems Competencies */}
          <Column id="competencies" fillWidth gap="s">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionEyebrow}>Technical Architecture</span>
              <Heading as="h2" variant="heading-strong-xl">
                Systems Competencies
              </Heading>
            </div>

            <div className={styles.skillsQuad}>
              {/* Pillar 1: AI & Agents */}
              <div className={styles.skillCard}>
                <div className={styles.skillCardHeader}>
                  <span>01 / AI & AGENTS</span>
                  <span className={styles.skillSubBadge}>Applied AI</span>
                </div>
                <div className={styles.skillPills}>
                  <span className={styles.skillPill}>Hermes Agent Pipeline</span>
                  <span className={styles.skillPill}>Ollama (Local LLM)</span>
                  <span className={styles.skillPill}>Gemini</span>
                  <span className={styles.skillPill}>Test &amp; Lint Verification Gates</span>
                  <span className={styles.skillPill}>n8n Automation</span>
                  <span className={styles.skillPill}>MCP Protocol</span>
                </div>
              </div>

              {/* Pillar 2: Backend & Storage */}
              <div className={styles.skillCard}>
                <div className={styles.skillCardHeader}>
                  <span>02 / BACKEND & STORAGE</span>
                  <span className={styles.skillSubBadge}>Core Infra</span>
                </div>
                <div className={styles.skillPills}>
                  <span className={styles.skillPill}>Node.js 22</span>
                  <span className={styles.skillPill}>Python 3</span>
                  <span className={styles.skillPill}>PostgreSQL</span>
                  <span className={styles.skillPill}>Payload CMS 3</span>
                  <span className={styles.skillPill}>TimescaleDB</span>
                  <span className={styles.skillPill}>Redis Cache</span>
                </div>
              </div>

              {/* Pillar 3: Frontend & Mobile */}
              <div className={styles.skillCard}>
                <div className={styles.skillCardHeader}>
                  <span>03 / FRONTEND & MOBILE</span>
                  <span className={styles.skillSubBadge}>Client Apps</span>
                </div>
                <div className={styles.skillPills}>
                  <span className={styles.skillPill}>Next.js 15/16</span>
                  <span className={styles.skillPill}>React 19</span>
                  <span className={styles.skillPill}>TypeScript</span>
                  <span className={styles.skillPill}>Flutter 3 & Dart</span>
                  <span className={styles.skillPill}>IndexedDB &amp; Offline Sync</span>
                  <span className={styles.skillPill}>Tauri 2</span>
                  <span className={styles.skillPill}>Once UI</span>
                </div>
              </div>

              {/* Pillar 4: DevOps & Systems */}
              <div className={styles.skillCard}>
                <div className={styles.skillCardHeader}>
                  <span>04 / DEVOPS & SYSTEMS</span>
                  <span className={styles.skillSubBadge}>Deployment</span>
                </div>
                <div className={styles.skillPills}>
                  <span className={styles.skillPill}>Docker Containers</span>
                  <span className={styles.skillPill}>Nginx Reverse Proxy</span>
                  <span className={styles.skillPill}>PM2 Process Management</span>
                  <span className={styles.skillPill}>Linux VPS Hosting</span>
                  <span className={styles.skillPill}>Git Hooks & CI/CD</span>
                  <span className={styles.skillPill}>AWS S3 Storage</span>
                </div>
              </div>
            </div>
          </Column>

          {/* 03. Work Experience */}
          <Column id="experience" fillWidth gap="s">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionEyebrow}>Engineering Experience</span>
              <Heading as="h2" variant="heading-strong-xl">
                Work Experience
              </Heading>
            </div>

            <div className={styles.timeline}>
              {/* Role 1: Pageup People */}
              <div className={styles.timelineItem}>
                <div className={styles.timelineHeader}>
                  <h3 className={styles.timelineCompany}>Pageup People</h3>
                  <span className={styles.timelinePeriod}>Oct 2023 – Jun 2025</span>
                </div>
                <div className={styles.timelineRole}>Software Engineer</div>
                <p className={styles.timelineDesc}>
                  Worked on a multi-tenant recruitment marketing platform serving international
                  clients.
                </p>
                <ul className={styles.timelineBullets}>
                  <li>Worked on real-time WebSocket chat features for candidate interactions.</li>
                  <li>
                    Worked on batch and streaming timeseries ETL pipelines and integrated
                    LLM-powered candidate screening features.
                  </li>
                  <li>Contributed to frontend modernization using Next.js.</li>
                </ul>
              </div>

              {/* Role 2: MobileKraft */}
              <div className={styles.timelineItem}>
                <div className={styles.timelineHeader}>
                  <h3 className={styles.timelineCompany}>MobileKraft</h3>
                  <span className={styles.timelinePeriod}>Sep 2022 – Jul 2023</span>
                </div>
                <div className={styles.timelineRole}>Software Engineer</div>
                <p className={styles.timelineDesc}>
                  Built full-stack web and Flutter mobile applications for client projects.
                </p>
                <ul className={styles.timelineBullets}>
                  <li>
                    Built cross-platform Flutter features, including offline SQLite caching,
                    biometric login, and push notifications.
                  </li>
                  <li>
                    Built an interactive visual API query editor and added Redis caching for API
                    endpoints.
                  </li>
                </ul>
              </div>

              {/* Role 3: Himalayan Techies */}
              <div className={styles.timelineItem}>
                <div className={styles.timelineHeader}>
                  <h3 className={styles.timelineCompany}>Himalayan Techies</h3>
                  <span className={styles.timelinePeriod}>Dec 2019 – Jul 2022</span>
                </div>
                <div className={styles.timelineRole}>Software Engineer</div>
                <p className={styles.timelineDesc}>
                  Worked on full-stack features for municipal, government, and community
                  applications, including offline-first flows for intermittent connectivity.
                </p>
                <ul className={styles.timelineBullets}>
                  <li>
                    Built offline-first PWA features with client-side synchronization and conflict
                    handling for field workers.
                  </li>
                  <li>
                    Developed financial transaction tracking and administrative ledgers for
                    community records.
                  </li>
                </ul>
              </div>
            </div>
          </Column>

          {/* 04. Education */}
          <Column id="education" fillWidth gap="s">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionEyebrow}>Academic Preparation</span>
              <Heading as="h2" variant="heading-strong-xl">
                Education & Studies
              </Heading>
            </div>

            <div className={styles.studiesGrid}>
              <div className={styles.studyCard}>
                <h3 className={styles.studyInst}>Kingston University | London</h3>
                <div className={styles.studyDegree}>
                  MSc in Software Engineering with Management Studies
                </div>
                <div className={styles.studyTime}>Postgraduate Degree · London, United Kingdom</div>
              </div>

              <div className={styles.studyCard}>
                <h3 className={styles.studyInst}>Patan Campus | Tribhuvan University</h3>
                <div className={styles.studyDegree}>
                  BSc in Computer Science and Information Technology (BSc CSIT)
                </div>
                <div className={styles.studyTime}>Undergraduate Degree · Lalitpur, Nepal</div>
              </div>
            </div>
          </Column>

          {/* 05. Research Notes */}
          <Column id="research" fillWidth gap="s">
            <div className={styles.sectionHeader}>
              <span className={styles.sectionEyebrow}>Research &amp; Writing</span>
              <Heading as="h2" variant="heading-strong-xl">
                Research Notes
              </Heading>
            </div>

            <div className={styles.researchBox}>
              <Column fillWidth gap="8">
                <Row horizontal="between" vertical="center" fillWidth wrap gap="8">
                  <Heading as="h3" variant="heading-strong-l">
                    Reliable Agentic Software Engineering: Open Questions and a Research Plan
                  </Heading>
                  <Tag variant="brand" size="s">
                    Research Note
                  </Tag>
                </Row>
                <Text variant="body-default-m" onBackground="neutral-weak">
                  A research plan on trustworthy, verifiable, and autonomous AI-assisted software
                  development: methodological dimensions, benchmarks to examine, open questions, and
                  three proposed experimental designs.
                </Text>
              </Column>

              <Row gap="8" wrap>
                <span className={styles.skillPill}>Agentic Reliability</span>
                <span className={styles.skillPill}>Software Verification</span>
                <span className={styles.skillPill}>LLM Agent Evaluation</span>
                <span className={styles.skillPill}>Research Design</span>
              </Row>

              <Row
                horizontal="between"
                vertical="center"
                fillWidth
                wrap
                gap="8"
                style={{ borderTop: "1px dashed var(--neutral-border-weak)", paddingTop: "12px" }}
              >
                <Text variant="label-default-s" onBackground="neutral-weak">
                  Aayurt Shrestha · Independent research note, September 2026 · Not peer reviewed
                </Text>
                <SmartLink
                  href="/blog/reliable-agentic-software-engineering"
                  suffixIcon="arrowRight"
                >
                  <Text variant="label-strong-m">Read the research note</Text>
                </SmartLink>
              </Row>
            </div>

            <div className={styles.researchBox}>
              <Column fillWidth gap="8">
                <Row horizontal="between" vertical="center" fillWidth wrap gap="8">
                  <Heading as="h3" variant="heading-strong-l">
                    Autonomy in the Clinic: Research Questions for Agentic AI
                  </Heading>
                  <Tag variant="brand" size="s">
                    Research Note
                  </Tag>
                </Row>
                <Text variant="body-default-m" onBackground="neutral-weak">
                  An exploratory note on long-horizon planning, formal verification, multi-agent
                  coordination, and human oversight for agentic AI in clinical settings.
                </Text>
              </Column>

              <Row gap="8" wrap>
                <span className={styles.skillPill}>Long-Horizon Planning</span>
                <span className={styles.skillPill}>Formal Verification</span>
                <span className={styles.skillPill}>Multi-Agent Coordination</span>
                <span className={styles.skillPill}>Human Oversight</span>
                <span className={styles.skillPill}>Clinical AI Safety</span>
              </Row>

              <Row
                horizontal="between"
                vertical="center"
                fillWidth
                wrap
                gap="8"
                style={{ borderTop: "1px dashed var(--neutral-border-weak)", paddingTop: "12px" }}
              >
                <Text variant="label-default-s" onBackground="neutral-weak">
                  Aayurt Shrestha · Independent research note, March 2026 · Not peer reviewed
                </Text>
                <SmartLink
                  href="/blog/autonomy-in-the-clinic-the-research-frontier-of-agentic-ai"
                  suffixIcon="arrowRight"
                >
                  <Text variant="label-strong-m">Read the research note</Text>
                </SmartLink>
              </Row>
            </div>
          </Column>
        </main>
      </div>
    </Column>
  );
}
