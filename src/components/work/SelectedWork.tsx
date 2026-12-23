import Link from "next/link";
import { HiOutlineArrowRight, HiOutlineArrowUpRight } from "react-icons/hi2";
import type { Project } from "../../../payload-types";
import styles from "./SelectedWork.module.scss";

export interface SelectedWorkProps {
  projects: Project[];
  variant?: "home" | "work";
}

/**
 * Presentation order for the portfolio work grid. Data still comes from the
 * Payload projects passed in by the caller; these lists only decide which
 * curated projects appear and where.
 */
const PRIMARY_CARD_SLUGS = ["hermes", "afno-events", "syasyah-samaj"] as const;
const OPEN_SOURCE_SLUG = "8848-ui";
const MORE_WORK_SLUGS = ["nepse-analyser", "astro-guru"] as const;

const TITLE_SEPARATOR = /\s+[—–]\s+/;
const DISCLAIMER_PATTERN = /not investment advice|not astronomy research/i;
const DISCLAIMER_SENTENCE_PATTERN = /[^.!?]+[.!?]+(?:\s|$)/g;

function pickProjects(projects: Project[], slugs: readonly string[]): Project[] {
  const bySlug = new Map<string, Project>();
  for (const project of projects) {
    if (project.slug) {
      bySlug.set(project.slug, project);
    }
  }

  const picked: Project[] = [];
  for (const slug of slugs) {
    const project = bySlug.get(slug);
    if (project) {
      picked.push(project);
    }
  }
  return picked;
}

/** "Afno Events — Event Ticketing…" -> { name: "Afno Events", kind: "Event Ticketing…" } */
function splitTitle(title: string): { name: string; kind: string } {
  const [name, ...rest] = title.split(TITLE_SEPARATOR);
  return {
    name: name?.trim() || title.trim(),
    kind: rest.join(" — ").trim(),
  };
}

/** First complete sentence of a CMS description, used as a short summary. */
function firstSentence(text: string): string {
  const trimmed = text.trim();
  const match = trimmed.match(/^.+?[.!?](?=\s|$)/);
  return match ? match[0] : trimmed;
}

/**
 * Some project descriptions carry a scope caveat ("not investment advice").
 * Surface it next to the short index summary instead of losing it in the
 * clamp or the case study.
 */
function findDisclaimer(description: string): string | null {
  if (!DISCLAIMER_PATTERN.test(description)) {
    return null;
  }
  const sentences = description.match(DISCLAIMER_SENTENCE_PATTERN) ?? [];
  const disclaimer = sentences
    .map((sentence) => sentence.trim())
    .find((sentence) => {
      return DISCLAIMER_PATTERN.test(sentence);
    });
  return disclaimer ?? null;
}

function ExternalAction({
  href,
  name,
  label,
  description,
}: {
  href: string;
  name: string;
  label: string;
  description: string;
}) {
  return (
    <a
      className={styles.externalLink}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name}: ${description} (opens in a new tab)`}
    >
      <span>{label}</span>
      <HiOutlineArrowUpRight aria-hidden="true" />
    </a>
  );
}

function CaseStudyLink({
  name,
  slug,
  className,
}: { name: string; slug: string; className: string }) {
  return (
    <Link className={className} href={`/work/${slug}`} aria-label={`Read the ${name} case study`}>
      <span>Case study</span>
      <HiOutlineArrowRight aria-hidden="true" />
    </Link>
  );
}

function WorkCard({
  project,
  index,
  headingLevel,
  wide = false,
  badge,
}: {
  project: Project;
  index: number;
  headingLevel: "h2" | "h3";
  wide?: boolean;
  badge?: string;
}) {
  const { name, kind } = splitTitle(project.title);
  // Every card keeps to the opening sentence; the wide card only changes
  // layout, so long descriptions never turn a card into a wall of text.
  const summary = firstSentence(project.description ?? "");
  const role = project.role?.trim();
  const slug = project.slug ?? "";
  const liveUrl = project.links?.liveUrl;
  const repoUrl = project.links?.repoUrl;
  const hasExternalLinks = Boolean(liveUrl || repoUrl);
  const Heading = headingLevel;

  return (
    <article className={wide ? `${styles.card} ${styles.cardWide}` : styles.card}>
      <div className={styles.cardTop}>
        <span className={styles.index} aria-hidden="true">
          {String(index).padStart(2, "0")}
        </span>
        {(badge || role) && (
          <span className={styles.cardMeta}>
            {badge && <span className={styles.badge}>{badge}</span>}
            {role && <span className={styles.role}>{role}</span>}
          </span>
        )}
      </div>

      <div className={styles.cardBody}>
        <div className={styles.cardHeading}>
          {kind && <p className={styles.kind}>{kind}</p>}
          <Heading className={styles.title}>{name}</Heading>
        </div>
        {summary && <p className={styles.summary}>{summary}</p>}
      </div>

      <div className={styles.cardFooter}>
        <CaseStudyLink name={name} slug={slug} className={styles.caseLink} />
        {hasExternalLinks && (
          <span className={styles.externalActions}>
            {liveUrl && (
              <ExternalAction href={liveUrl} name={name} label="Live" description="live site" />
            )}
            {repoUrl && (
              <ExternalAction
                href={repoUrl}
                name={name}
                label="GitHub"
                description="GitHub repository"
              />
            )}
          </span>
        )}
      </div>
    </article>
  );
}

function MoreWorkRow({ project, index }: { project: Project; index: number }) {
  const { name, kind } = splitTitle(project.title);
  const summary = firstSentence(project.description ?? "");
  const disclaimer = findDisclaimer(project.description ?? "");
  const role = project.role?.trim();
  const slug = project.slug ?? "";
  const liveUrl = project.links?.liveUrl;
  const repoUrl = project.links?.repoUrl;
  const hasExternalLinks = Boolean(liveUrl || repoUrl);

  return (
    <li className={styles.moreItem}>
      <div className={styles.moreLeading}>
        <span className={styles.moreIndex} aria-hidden="true">
          {String(index).padStart(2, "0")}
        </span>
        <div className={styles.moreBody}>
          {kind && <p className={styles.moreKind}>{kind}</p>}
          <div className={styles.moreHeading}>
            <h3 className={styles.moreName}>{name}</h3>
            {role && <span className={styles.role}>{role}</span>}
          </div>
          {summary && <p className={styles.moreSummary}>{summary}</p>}
          {disclaimer && <p className={styles.disclaimer}>{disclaimer}</p>}
        </div>
      </div>

      <div className={styles.moreActions}>
        <CaseStudyLink name={name} slug={slug} className={styles.caseLink} />
        {hasExternalLinks && (
          <span className={styles.externalActions}>
            {liveUrl && (
              <ExternalAction href={liveUrl} name={name} label="Live" description="live site" />
            )}
            {repoUrl && (
              <ExternalAction
                href={repoUrl}
                name={name}
                label="GitHub"
                description="GitHub repository"
              />
            )}
          </span>
        )}
      </div>
    </li>
  );
}

function OpenSourceStrip({ project }: { project: Project }) {
  const { name, kind } = splitTitle(project.title);
  const summary = firstSentence(project.description ?? "");
  const slug = project.slug ?? "";
  const liveUrl = project.links?.liveUrl;
  const repoUrl = project.links?.repoUrl;
  const hasExternalLinks = Boolean(liveUrl || repoUrl);

  return (
    <div className={styles.strip}>
      <div className={styles.stripMain}>
        <div className={styles.stripHeading}>
          <span className={styles.badge}>Open source</span>
          <span className={styles.stripName}>{name}</span>
          {kind && <span className={styles.stripKind}>{kind}</span>}
        </div>
        {summary && <p className={styles.stripSummary}>{summary}</p>}
      </div>

      <div className={styles.stripActions}>
        <CaseStudyLink name={name} slug={slug} className={styles.actionLink} />
        {hasExternalLinks && (
          <span className={styles.externalActions}>
            {liveUrl && (
              <ExternalAction href={liveUrl} name={name} label="Live" description="live site" />
            )}
            {repoUrl && (
              <ExternalAction
                href={repoUrl}
                name={name}
                label="GitHub"
                description="GitHub repository"
              />
            )}
          </span>
        )}
      </div>
    </div>
  );
}

/**
 * Reusable selected-work grid for the Work index and Home.
 *
 * Server component: the caller supplies the curated Payload projects (it never
 * fetches). "home" shows the three primary case studies plus a compact 8848 UI
 * open-source strip; "work" adds the 8848 UI card and the two "More work" rows.
 */
export function SelectedWork({ projects, variant = "home" }: SelectedWorkProps) {
  const primaryCards = pickProjects(projects, PRIMARY_CARD_SLUGS);
  const openSource = pickProjects(projects, [OPEN_SOURCE_SLUG])[0];
  const moreWork = variant === "work" ? pickProjects(projects, MORE_WORK_SLUGS) : [];
  const isWorkIndex = variant === "work";

  if (primaryCards.length === 0 && !openSource && moreWork.length === 0) {
    return null;
  }

  const moreStartIndex = primaryCards.length + (isWorkIndex && openSource ? 1 : 0) + 1;
  // Cards are h3 under Home's section heading, and h2 directly under the Work
  // page's h1. "More work" keeps an h2 with h3 rows in both cases.
  const cardHeadingLevel = isWorkIndex ? "h2" : "h3";

  return (
    <div className={styles.container}>
      {(primaryCards.length > 0 || (isWorkIndex && openSource)) && (
        <div className={styles.grid}>
          {primaryCards.map((project, position) => (
            <WorkCard
              key={project.slug || project.id}
              project={project}
              index={position + 1}
              headingLevel={cardHeadingLevel}
            />
          ))}
          {isWorkIndex && openSource && (
            <WorkCard
              key={openSource.slug || openSource.id}
              project={openSource}
              index={primaryCards.length + 1}
              headingLevel={cardHeadingLevel}
              wide
              badge="Open source"
            />
          )}
        </div>
      )}

      {!isWorkIndex && openSource && <OpenSourceStrip project={openSource} />}

      {moreWork.length > 0 && (
        <section className={styles.more} aria-labelledby="more-work-heading">
          <div className={styles.moreHead}>
            <h2 id="more-work-heading" className={styles.moreTitle}>
              More work
            </h2>
          </div>
          <ul className={styles.moreList}>
            {moreWork.map((project, position) => (
              <MoreWorkRow
                key={project.slug || project.id}
                project={project}
                index={moreStartIndex + position}
              />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
