import { availability, baseURL, person } from "@/resources";
import { social } from "@/resources/content";
import { getImageUrl, getTenantBySlug } from "@/utils/payload";
import { Avatar, Button, Column, Meta, Schema } from "@once-ui-system/core";
import type { Metadata } from "next";
import Link from "next/link";
import styles from "./cv.module.scss";

const META_DESCRIPTION =
  "CV of Aayurt Shrestha, a software engineer working on reliable agentic systems, with experience across web platforms, applied AI, and offline-first community software.";
const OG_IMAGE = "/images/og/preview.png";
const ROLE = "Software engineer working on reliable agentic systems.";
const LOCATION = "Kathmandu, Nepal · UTC+5:45";

const EXPERIENCE = [
  {
    company: "Pageup People",
    role: "Software Engineer",
    period: "Oct 2023 – Jun 2025",
    bullets: [
      "Worked on real-time WebSocket chat features for candidate interactions.",
      "Worked on batch and streaming timeseries ETL pipelines and integrated LLM-powered candidate screening features.",
    ],
  },
  {
    company: "MobileKraft",
    role: "Software Engineer",
    period: "Sep 2022 – Jul 2023",
    bullets: [
      "Built cross-platform Flutter features, including offline SQLite caching, biometric login, and push notifications.",
      "Built an interactive visual API query editor and added Redis caching for API endpoints.",
    ],
  },
  {
    company: "Himalayan Techies",
    role: "Software Engineer",
    period: "Dec 2019 – Jul 2022",
    bullets: [
      "Built offline-first PWA features with client-side synchronization and conflict handling for field workers.",
      "Developed financial transaction tracking and administrative ledgers for community records.",
    ],
  },
] as const;

const EDUCATION = [
  {
    qualification: "MSc in Software Engineering with Management Studies",
    institution: "Kingston University, London",
  },
  {
    qualification: "BSc in Computer Science and Information Technology (CSIT)",
    institution: "Patan Campus, Tribhuvan University, Lalitpur",
  },
] as const;

const SELECTED_WORK = [
  {
    title: "Hermes",
    href: "/work/hermes",
    description: "Multi-agent workbench: DAG planning, sandboxed workers, MCP tools.",
  },
  {
    title: "Afno Events",
    href: "/work/afno-events",
    description: "Nepalese diaspora ticketing with Stripe checkout and QR check-in.",
  },
  {
    title: "Syasyah Samaj",
    href: "/work/syasyah-samaj",
    description: "Multi-tenant, offline-first community accounting and billing.",
  },
  {
    title: "8848 UI",
    href: "/work/8848-ui",
    description: "Open-source React component system and MCP server.",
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

type ContactItem = {
  label: string;
  href: string;
  display: string;
  external: boolean;
};

type SectionHeadingProps = {
  index: string;
  id: string;
  title: string;
};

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

function formatLink(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");
}

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await getTenantBySlug();
  const name = tenant?.name || person.name;

  return Meta.generate({
    title: `CV — ${name}`,
    description: META_DESCRIPTION,
    baseURL: baseURL,
    image: OG_IMAGE,
    path: "/cv",
  });
}

export default async function CVPage() {
  const tenant = await getTenantBySlug();
  const name = tenant?.name || person.name;
  const title = `CV — ${name}`;
  const avatarUrl = getImageUrl(tenant?.avatar) || person.avatar;
  const avatarImage = getImageUrl(tenant?.avatar) || `${baseURL}${person.avatar}`;
  const cvUrl = tenant?.cv ? getImageUrl(tenant.cv) : "";
  const email = tenant?.contactInfo?.email || tenant?.email || person.email;
  const githubUrl =
    tenant?.socialMedia?.github || social.find((item) => item.icon === "github")?.link || "";
  const linkedinUrl =
    tenant?.socialMedia?.linkedin || social.find((item) => item.icon === "linkedin")?.link || "";

  const contactItems: ContactItem[] = [];
  if (email) {
    contactItems.push({
      label: "Email",
      href: `mailto:${email}`,
      display: email,
      external: false,
    });
  }
  if (githubUrl) {
    contactItems.push({
      label: "GitHub",
      href: githubUrl,
      display: formatLink(githubUrl),
      external: true,
    });
  }
  if (linkedinUrl) {
    contactItems.push({
      label: "LinkedIn",
      href: linkedinUrl,
      display: formatLink(linkedinUrl),
      external: true,
    });
  }

  return (
    <Column fillWidth maxWidth="l" paddingY="24" horizontal="center">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path="/cv"
        title={title}
        description={META_DESCRIPTION}
        image={OG_IMAGE}
        author={{ name, url: `${baseURL}/cv`, image: avatarImage }}
      />

      <main className={styles.page} aria-labelledby="cv-name">
        <header className={styles.header}>
          <div className={styles.identity}>
            <Avatar
              className={styles.avatar}
              src={avatarUrl}
              size="xl"
              aria-label={`Portrait of ${name}`}
              style={{
                width: "var(--cv-avatar)",
                height: "var(--cv-avatar)",
                minWidth: "var(--cv-avatar)",
                minHeight: "var(--cv-avatar)",
              }}
            />
            <div className={styles.identityText}>
              <p className={styles.eyebrow}>Curriculum Vitae</p>
              <h1 id="cv-name" className={styles.name}>
                {name}
              </h1>
              <p className={styles.role}>{ROLE}</p>
              <p className={styles.availability}>
                <span className={styles.statusDot} aria-hidden="true" />
                <span>{availability}</span>
              </p>
              <p className={styles.location}>{LOCATION}</p>
            </div>
          </div>

          {cvUrl ? (
            <div className={styles.headerMeta}>
              <Button
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="m"
                prefixIcon="document"
                label="Download CV (PDF)"
                aria-label="Download CV (PDF) (opens in a new tab)"
              />
            </div>
          ) : null}
        </header>

        <div className={styles.body}>
          <div className={styles.primary}>
            <section className={styles.section} aria-labelledby="profile-title">
              <SectionHeading index="01" id="profile-title" title="Profile" />
              <div className={styles.prose}>
                <p>
                  I am a software engineer with independent research interests in reliable agentic
                  systems, web platforms, and applied AI. Since 2019, I have worked on multi-tenant
                  recruitment platforms, offline-first community accounting and portal software for
                  Newar communities in Lalitpur, and independent projects in agent tooling and
                  design systems.
                </p>
                <p>
                  My current interests center on making agent systems more reliable: tests and lint
                  gates, sandboxed execution, and human-in-the-loop oversight. I approach these
                  questions as a software engineer, by building and testing mechanisms.
                </p>
              </div>
            </section>

            <section className={styles.section} aria-labelledby="education-title">
              <SectionHeading index="02" id="education-title" title="Education" />
              <ol className={styles.educationList}>
                {EDUCATION.map((item) => (
                  <li key={item.qualification} className={styles.educationItem}>
                    <h3 className={styles.educationName}>{item.qualification}</h3>
                    <p className={styles.educationInstitution}>{item.institution}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className={styles.section} aria-labelledby="experience-title">
              <SectionHeading index="03" id="experience-title" title="Experience" />
              <ol className={styles.entries}>
                {EXPERIENCE.map((job) => (
                  <li key={job.company} className={styles.entry}>
                    <div className={styles.entryHead}>
                      <div className={styles.entryTitle}>
                        <h3 className={styles.entryName}>{job.company}</h3>
                        <span className={styles.entryRole}>{job.role}</span>
                      </div>
                      <span className={styles.period}>{job.period}</span>
                    </div>
                    <ul className={styles.bullets}>
                      {job.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <div className={styles.secondary}>
            <section className={styles.section} aria-labelledby="work-title">
              <SectionHeading index="04" id="work-title" title="Selected work" />
              <ul className={styles.workList}>
                {SELECTED_WORK.map((item) => (
                  <li key={item.href} className={styles.workItem}>
                    <h3 className={styles.workName}>
                      <Link href={item.href} className={styles.workLink}>
                        {item.title}
                        <span className={styles.workArrow} aria-hidden="true">
                          →
                        </span>
                        <span className={styles.srOnly}> — case study</span>
                      </Link>
                    </h3>
                    <p className={styles.workDescription}>{item.description}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className={styles.section} aria-labelledby="skills-title">
              <SectionHeading index="05" id="skills-title" title="Skills" />
              <dl className={styles.skillList}>
                {SKILL_GROUPS.map((group) => (
                  <div key={group.label} className={styles.skillGroup}>
                    <dt className={styles.skillLabel}>{group.label}</dt>
                    <dd className={styles.skillValue}>{group.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </div>

        {contactItems.length > 0 ? (
          <section className={styles.contact} aria-labelledby="contact-title">
            <div className={styles.contactHead}>
              <span className={styles.sectionIndex} aria-hidden="true">
                06
              </span>
              <h2 id="contact-title" className={styles.sectionTitle}>
                Contact
              </h2>
            </div>
            <dl className={styles.contactList}>
              {contactItems.map((item) => (
                <div key={item.label} className={styles.contactItem}>
                  <dt className={styles.contactLabel}>{item.label}</dt>
                  <dd className={styles.contactValue}>
                    <a
                      className={styles.contactLink}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                    >
                      {item.display}
                      {item.external ? (
                        <>
                          <span className={styles.externalMark} aria-hidden="true">
                            ↗
                          </span>
                          <span className={styles.srOnly}> (opens in a new tab)</span>
                        </>
                      ) : null}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}
      </main>
    </Column>
  );
}
