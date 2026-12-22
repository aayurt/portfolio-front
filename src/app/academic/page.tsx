import { baseURL, person } from "@/resources";
import { formatDate } from "@/utils/formatDate";
import { getImageUrl, getPosts, getTenantBySlug } from "@/utils/payload";
import { Column, Meta, Schema } from "@once-ui-system/core";
import type { Metadata } from "next";
import Link from "next/link";
import {
  HiOutlineArrowDownTray,
  HiOutlineArrowRight,
  HiOutlineArrowUpRight,
  HiOutlineEnvelope,
} from "react-icons/hi2";
import { SiGithub, SiLinkedin } from "react-icons/si";
import type { Post, Tenant } from "../../../payload-types";
import styles from "./academic.module.scss";

const CONTACT_EMAIL = person.email;
const CV_REQUEST_SUBJECT = "CV request — Aayurt Shrestha";
const CV_REQUEST_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(CV_REQUEST_SUBJECT)}`;
const GITHUB_URL = "https://github.com/aayurt";
const LINKEDIN_URL = "https://www.linkedin.com/in/aayurt-shrestha/";
const META_DESCRIPTION =
  "Software engineer and independent researcher working on reliable, verifiable agentic AI and software systems. Open to PhD and research positions, as well as engineering roles.";

const SECTION_LINKS = [
  { id: "research-direction", label: "Research direction" },
  { id: "research-interests", label: "Research interests" },
  { id: "research-notes", label: "Research notes" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "systems", label: "Systems" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

const RESEARCH_INTERESTS = [
  "Reliable agentic systems",
  "Verification and runtime guardrails",
  "LLM agents for software engineering",
  "Human-in-the-loop clinical AI",
  "Multi-agent coordination",
] as const;

/**
 * Static spine for the two self-published notes. Matching post titles and
 * dates from the CMS are layered on top when available; the notes remain
 * listed, with their fallback titles, when the CMS is unreachable.
 */
const RESEARCH_NOTES = [
  {
    slug: "autonomy-in-the-clinic-the-research-frontier-of-agentic-ai",
    title: "Autonomy in the Clinic: Research Questions for Agentic AI",
    description: "Exploratory note on clinical agent reliability and oversight.",
  },
  {
    slug: "reliable-agentic-software-engineering",
    title: "Reliable Agentic Software Engineering: Open Questions and a Research Plan",
    description: "Early note on verification and reliability for autonomous coding agents.",
  },
] as const;

const EDUCATION = [
  {
    qualification: "MSc Software Engineering with Management Studies",
    institution: "Kingston University, London",
  },
  {
    qualification: "BSc Computer Science and Information Technology (CSIT)",
    institution: "Patan Campus, Tribhuvan University, Lalitpur",
  },
] as const;

const EXPERIENCE = [
  {
    company: "Pageup People",
    role: "Software Engineer",
    period: "Oct 2023 – Jun 2025",
    summary:
      "Worked on multi-tenant recruitment platforms, real-time collaboration, and frontend modernisation.",
  },
  {
    company: "MobileKraft",
    role: "Software Engineer",
    period: "Sep 2022 – Jul 2023",
    summary: "Worked across full-stack web and Flutter app development.",
  },
  {
    company: "Himalayan Techies",
    role: "Software Engineer",
    period: "Dec 2019 – Jul 2022",
    summary: "Worked on full-stack and offline-first systems for municipal and community clients.",
  },
] as const;

const SYSTEMS = [
  {
    name: "Hermes",
    description:
      "An experimental multi-agent workbench for decomposing, executing, and checking software tasks — with DAG planning, sandboxed workers, MCP tools, and test/lint feedback loops. The project closest to my research interests in agent reliability.",
    href: null,
    linkLabel: null,
  },
  {
    name: "Afno Events",
    description:
      "Event ticketing for Nepalese diaspora events in Britain, with a Next.js web app, Flutter app, Stripe checkout, QR tickets, and a live door scanner.",
    href: "https://afnoevents.co.uk",
    linkLabel: "afnoevents.co.uk",
  },
  {
    name: "Syasyah Samaj",
    description:
      "Multi-tenant, offline-first billing and accounting for 10 Ilaka books in Lalitpur, with a React SPA, Tauri desktop client, and public community portal.",
    href: "https://syasyahsamaj.com",
    linkLabel: "syasyahsamaj.com",
  },
  {
    name: "8848 UI",
    description: "Open-source React component system and MCP server.",
    href: "https://8848.aayurtshrestha.com.np",
    linkLabel: "8848.aayurtshrestha.com.np",
  },
] as const;

const SKILL_GROUPS = [
  { label: "Languages", value: "TypeScript, JavaScript, Python, Dart" },
  { label: "Web & data", value: "React, Next.js, Node.js, Flutter, PostgreSQL, Payload CMS" },
  {
    label: "Systems & tooling",
    value: "Docker, Linux, Nginx, PM2, MCP, test and lint verification, n8n",
  },
] as const;

type ResearchNote = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string | null;
};

type PublishedDate = {
  iso: string;
  label: string;
};

type SectionHeadingProps = {
  index: string;
  id: string;
  title: string;
};

function getPageTitle(name: string) {
  return `${name} | Academic Profile`;
}

function resolveCvUrl(tenant: Tenant | null): string {
  const uploadedCv = tenant?.cv ? getImageUrl(tenant.cv) : "";
  return uploadedCv || person.resume || "";
}

function getResearchNotes(posts: Post[]): ResearchNote[] {
  return RESEARCH_NOTES.map((note) => {
    const match = posts.find((post) => post.slug === note.slug);
    const cmsTitle = match?.title?.trim();

    return {
      slug: note.slug,
      title: cmsTitle || note.title,
      description: note.description,
      publishedAt: match?.publishedAt ?? null,
    };
  });
}

function getPublishedDate(value: string | null | undefined): PublishedDate | null {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return { iso: date.toISOString(), label: formatDate(value) };
}

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await getTenantBySlug();
  const name = tenant?.name || person.name;
  const title = getPageTitle(name);

  return Meta.generate({
    title,
    description: META_DESCRIPTION,
    baseURL,
    image: "/images/og/preview.png",
    path: "/academic",
  });
}

export default async function AcademicPage() {
  const [tenant, posts] = await Promise.all([
    getTenantBySlug(),
    getPosts().catch(() => [] as Post[]),
  ]);
  const name = tenant?.name || person.name;
  const title = getPageTitle(name);
  const cvUrl = resolveCvUrl(tenant);
  const notes = getResearchNotes(posts);
  const avatarUrl = getImageUrl(tenant?.avatar) || `${baseURL}${person.avatar}`;

  return (
    <Column fillWidth maxWidth="l" horizontal="center" paddingY="24">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path="/academic"
        title={title}
        description={META_DESCRIPTION}
        image="/images/og/preview.png"
        author={{ name, url: `${baseURL}/academic`, image: avatarUrl }}
      />

      <main className={styles.layout}>
        <div className={styles.rail}>
          <div className={styles.identity}>
            <p className={styles.eyebrow}>Academic profile</p>
            <h1 className={styles.name}>{name}</h1>
            <p className={styles.role}>
              Software engineer with independent research interests in reliable, verifiable agentic
              AI and systems.
            </p>
            <p className={styles.availability}>
              <span className={styles.statusDot} aria-hidden="true" />
              <span>
                Open to PhD and research positions, as well as engineering roles. Willing to
                relocate.
              </span>
            </p>
            <p className={styles.location}>Kathmandu, Nepal · UTC+5:45</p>
          </div>

          <div className={styles.cvAction}>
            {cvUrl ? (
              <a
                className={styles.buttonPrimary}
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <HiOutlineArrowDownTray aria-hidden="true" />
                Download CV (PDF)
                <span className={styles.srOnly}>{" (opens in a new tab)"}</span>
              </a>
            ) : (
              <a className={styles.buttonOutline} href={CV_REQUEST_HREF}>
                <HiOutlineEnvelope aria-hidden="true" />
                CV available on request
              </a>
            )}
          </div>

          <div className={styles.railBlock}>
            <p className={styles.railLabel}>Contact</p>
            <ul className={styles.contactItems}>
              <li>
                <a className={styles.contactLink} href={`mailto:${CONTACT_EMAIL}`}>
                  <HiOutlineEnvelope aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </li>
              <li>
                <a
                  className={styles.contactLink}
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SiGithub aria-hidden="true" />
                  <span>GitHub</span>
                  <HiOutlineArrowUpRight className={styles.externalIcon} aria-hidden="true" />
                  <span className={styles.srOnly}>{" (opens in a new tab)"}</span>
                </a>
              </li>
              <li>
                <a
                  className={styles.contactLink}
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SiLinkedin aria-hidden="true" />
                  <span>LinkedIn</span>
                  <HiOutlineArrowUpRight className={styles.externalIcon} aria-hidden="true" />
                  <span className={styles.srOnly}>{" (opens in a new tab)"}</span>
                </a>
              </li>
            </ul>
          </div>

          <nav className={`${styles.railBlock} ${styles.toc}`} aria-label="On this page">
            <p className={styles.railLabel}>On this page</p>
            <ul className={styles.tocList}>
              {SECTION_LINKS.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className={styles.main}>
          <section
            id="research-direction"
            className={styles.section}
            aria-labelledby="research-direction-title"
          >
            <SectionHeading index="01" id="research-direction-title" title="Research direction" />
            <p className={styles.lede}>
              I want to make autonomous agents reliable and accountable in high-stakes settings,
              where their actions affect people, software, or clinical care.
            </p>
            <div className={styles.prose}>
              <p>
                My interests span verification and runtime guardrails, long-horizon planning and
                state management, multi-agent coordination, and human oversight, including
                human-in-the-loop clinical AI. I approach these questions as a software engineer,
                with a preference for mechanisms that can be built, tested, and shown to fail
                safely.
              </p>
              <p>
                These are directions I am working toward rather than results I am reporting. I am
                especially interested in how reliability claims can be checked at runtime, and in
                how agent systems behave when tasks run long or span multiple agents. I welcome
                conversations with researchers and practitioners working on these problems.
              </p>
            </div>
          </section>

          <section
            id="research-interests"
            className={styles.section}
            aria-labelledby="research-interests-title"
          >
            <SectionHeading index="02" id="research-interests-title" title="Research interests" />
            <p className={styles.sectionIntro}>Current areas of interest.</p>
            <ul className={styles.interestList}>
              {RESEARCH_INTERESTS.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </section>

          <section
            id="research-notes"
            className={styles.section}
            aria-labelledby="research-notes-title"
          >
            <SectionHeading index="03" id="research-notes-title" title="Research notes" />
            <p className={styles.sectionIntro}>
              Two exploratory notes on agent reliability. These are self-published working notes,
              not peer-reviewed publications, and are best read as starting points for conversation
              rather than finished results.
            </p>
            <div className={styles.notes}>
              {notes.map((note) => {
                const published = getPublishedDate(note.publishedAt);
                const href = `/blog/${note.slug}`;

                return (
                  <article key={note.slug} className={styles.note}>
                    <div className={styles.noteTop}>
                      <p className={styles.noteLabel}>
                        Research note · self-published · not peer-reviewed
                      </p>
                      {published ? (
                        <time className={styles.noteDate} dateTime={published.iso}>
                          {published.label}
                        </time>
                      ) : null}
                    </div>
                    <h3 className={styles.noteTitle}>
                      <Link href={href}>{note.title}</Link>
                    </h3>
                    <p className={styles.noteDescription}>{note.description}</p>
                    <Link className={styles.noteLink} href={href}>
                      Read the note
                      <span className={styles.srOnly}>{`: ${note.title}`}</span>
                      <HiOutlineArrowRight aria-hidden="true" />
                    </Link>
                  </article>
                );
              })}
            </div>
          </section>

          <section id="education" className={styles.section} aria-labelledby="education-title">
            <SectionHeading index="04" id="education-title" title="Education" />
            <ul className={styles.entryList}>
              {EDUCATION.map((item) => (
                <li key={item.qualification} className={styles.entry}>
                  <h3 className={styles.entryTitle}>{item.qualification}</h3>
                  <p className={styles.entryMeta}>{item.institution}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="experience" className={styles.section} aria-labelledby="experience-title">
            <SectionHeading index="05" id="experience-title" title="Selected experience" />
            <ul className={styles.entryList}>
              {EXPERIENCE.map((role) => (
                <li key={role.company} className={styles.entry}>
                  <div className={styles.entryHead}>
                    <div>
                      <h3 className={styles.entryTitle}>{role.company}</h3>
                      <p className={styles.entryMeta}>{role.role}</p>
                    </div>
                    <p className={styles.entryDates}>{role.period}</p>
                  </div>
                  <p className={styles.entryBody}>{role.summary}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="systems" className={styles.section} aria-labelledby="systems-title">
            <SectionHeading index="06" id="systems-title" title="Selected systems" />
            <p className={styles.sectionIntro}>
              A small selection from my engineering work, spanning agent infrastructure and applied
              web platforms.
            </p>
            <div className={styles.systemsGrid}>
              {SYSTEMS.map((system) => (
                <article key={system.name} className={styles.system}>
                  <div className={styles.systemHead}>
                    <h3 className={styles.systemName}>{system.name}</h3>
                    {system.href && system.linkLabel ? (
                      <a
                        className={styles.systemLink}
                        href={system.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {system.linkLabel}
                        <HiOutlineArrowUpRight aria-hidden="true" />
                        <span className={styles.srOnly}>{" (opens in a new tab)"}</span>
                      </a>
                    ) : null}
                  </div>
                  <p className={styles.systemDescription}>{system.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="skills" className={styles.section} aria-labelledby="skills-title">
            <SectionHeading index="07" id="skills-title" title="Skills" />
            <dl className={styles.skills}>
              {SKILL_GROUPS.map((group) => (
                <div key={group.label} className={styles.skillRow}>
                  <dt className={styles.rowLabel}>{group.label}</dt>
                  <dd className={styles.rowValue}>{group.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="contact" className={styles.section} aria-labelledby="contact-title">
            <SectionHeading index="08" id="contact-title" title="Contact" />
            <p className={styles.contactCopy}>
              I am open to PhD and research positions, as well as engineering roles, and willing to
              relocate. Email is the best way to reach me, whether about a position or a shared
              research interest.
            </p>
            <dl className={styles.contactRows}>
              <div className={styles.contactRow}>
                <dt className={styles.rowLabel}>Email</dt>
                <dd className={styles.rowValue}>
                  <a className={styles.contactValue} href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                </dd>
              </div>
              <div className={styles.contactRow}>
                <dt className={styles.rowLabel}>GitHub</dt>
                <dd className={styles.rowValue}>
                  <a
                    className={styles.contactValue}
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    github.com/aayurt
                    <HiOutlineArrowUpRight aria-hidden="true" />
                    <span className={styles.srOnly}>{" (opens in a new tab)"}</span>
                  </a>
                </dd>
              </div>
              <div className={styles.contactRow}>
                <dt className={styles.rowLabel}>LinkedIn</dt>
                <dd className={styles.rowValue}>
                  <a
                    className={styles.contactValue}
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    linkedin.com/in/aayurt-shrestha
                    <HiOutlineArrowUpRight aria-hidden="true" />
                    <span className={styles.srOnly}>{" (opens in a new tab)"}</span>
                  </a>
                </dd>
              </div>
            </dl>
            <p className={styles.elsewhere}>
              <span className={styles.elsewhereLabel}>Elsewhere on this site:</span>
              <Link href="/research">Research</Link>
              <span aria-hidden="true">·</span>
              <Link href="/work">Work</Link>
            </p>
          </section>
        </div>
      </main>
    </Column>
  );
}

function SectionHeading({ index, id, title }: SectionHeadingProps) {
  return (
    <div className={styles.sectionHead}>
      <span className={styles.sectionIndex} aria-hidden="true">
        {index}
      </span>
      <h2 id={id} className={styles.sectionTitle}>
        {title}
      </h2>
    </div>
  );
}
