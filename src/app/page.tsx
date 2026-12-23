import type { Metadata } from "next";

import { ResearchFeed } from "@/components/blog/ResearchFeed";
import { SelectedWork } from "@/components/work/SelectedWork";
import { availability, baseURL, home, person } from "@/resources";
import { isResearchNote } from "@/utils/noteKind";
import { getImageUrl, getPosts, getProjects, getTenantBySlug } from "@/utils/payload";
import { Button, Column, Meta, Schema } from "@once-ui-system/core";
import styles from "./home.module.scss";

const titleSuffix = "Software Engineer";

function byNewest<T extends { publishedAt?: string | null; createdAt?: string | null }>(
  a: T,
  b: T,
): number {
  return (
    new Date(b.publishedAt || b.createdAt || 0).getTime() -
    new Date(a.publishedAt || a.createdAt || 0).getTime()
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getTenantBySlug();
  const name = data?.name || person.name;

  return Meta.generate({
    title: `${name} — ${titleSuffix}`,
    description: data?.intro?.introDescription || home.description,
    baseURL,
    path: "/",
    image: getImageUrl(data?.avatar) || home.image,
  });
}

export default async function Home() {
  const [data, posts, projects] = await Promise.all([getTenantBySlug(), getPosts(), getProjects()]);

  const name = data?.name || person.name;
  const email = data?.contactInfo?.email || data?.email || person.email;
  const avatarUrl = getImageUrl(data?.avatar);
  const avatar = avatarUrl || person.avatar;
  // Once UI's Schema prepends baseURL to the main image, so pass a root-relative path.
  const schemaImage = avatarUrl ? new URL(avatarUrl, baseURL).pathname : home.image;
  const headline = data?.intro?.intro || home.headline;
  const supporting = data?.intro?.introDescription || home.subline;
  const researchNotes = posts
    .filter((post) => isResearchNote(post.slug))
    .sort(byNewest)
    .slice(0, 2);
  const pageTitle = `${name} — ${titleSuffix}`;

  return (
    <Column maxWidth="l" fillWidth paddingY="16" horizontal="center">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path="/"
        title={pageTitle}
        description={data?.intro?.introDescription || home.description}
        image={schemaImage}
        author={{
          name,
          url: `${baseURL}/cv`,
          image: avatarUrl || `${baseURL}${person.avatar}`,
        }}
      />

      <div className={styles.page}>
        <header className={styles.hero}>
          <div className={styles.portraitWrap}>
            <img
              className={styles.portrait}
              src={avatar}
              alt={`Portrait of ${name}`}
              width={200}
              height={200}
              fetchPriority="high"
              decoding="async"
            />
          </div>

          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{name}</p>
            <h1 className={styles.headline}>{headline}</h1>
            <p className={styles.lede}>{supporting}</p>
            <p className={styles.availability}>
              <span className={styles.statusDot} aria-hidden="true" />
              <span>{availability}</span>
            </p>
            <div className={styles.actions}>
              <Button
                href={`mailto:${email}`}
                variant="primary"
                size="m"
                prefixIcon="email"
                label="Email"
              />
              <Button href="/cv" variant="secondary" size="m" prefixIcon="document" label="CV" />
            </div>
          </div>
        </header>

        <section className={styles.section} aria-labelledby="selected-work-heading">
          <div className={styles.sectionHeader}>
            <h2 id="selected-work-heading" className={styles.sectionTitle}>
              Selected work
            </h2>
          </div>
          <SelectedWork projects={projects} variant="home" />
        </section>

        {researchNotes.length > 0 && (
          <section className={styles.section} aria-labelledby="research-notes-heading">
            <div className={styles.sectionHeader}>
              <h2 id="research-notes-heading" className={styles.sectionTitle}>
                Research notes
              </h2>
            </div>
            <ResearchFeed posts={researchNotes} tenant={data} showLabel={false} />
          </section>
        )}

        <section className={styles.section} aria-labelledby="contact-heading">
          <div className={styles.sectionHeader}>
            <h2 id="contact-heading" className={styles.sectionTitle}>
              Contact
            </h2>
          </div>
          <div className={styles.contact}>
            <p className={styles.contactText}>The fastest way to reach me is email.</p>
            <a className={styles.emailLink} href={`mailto:${email}`}>
              {email}
            </a>
          </div>
        </section>
      </div>
    </Column>
  );
}
