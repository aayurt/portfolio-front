import { SelectedWork } from "@/components/work/SelectedWork";
import { baseURL, person } from "@/resources";
import { getImageUrl, getProjects, getTenantBySlug } from "@/utils/payload";
import { Column, Meta, Schema } from "@once-ui-system/core";
import type { Metadata } from "next";
import styles from "./work.module.scss";

const PAGE_DESCRIPTION =
  "Selected software projects and case studies across agent tooling, event ticketing, community accounting, market data, and open-source design systems.";
const OG_IMAGE = "/images/og/preview.png";

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await getTenantBySlug();
  const name = tenant?.name || person.name;
  return Meta.generate({
    title: `Work — ${name}`,
    description: PAGE_DESCRIPTION,
    baseURL: baseURL,
    image: OG_IMAGE,
    path: "/work",
  });
}

export default async function Work() {
  const [tenant, projects] = await Promise.all([getTenantBySlug(), getProjects()]);
  const name = tenant?.name || person.name;
  const avatar = getImageUrl(tenant?.avatar) || `${baseURL}${person.avatar}`;

  return (
    <Column fillWidth maxWidth="l" paddingY="16" horizontal="center">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path="/work"
        title={`Selected work — ${name}`}
        description={PAGE_DESCRIPTION}
        image={OG_IMAGE}
        author={{
          name: name,
          url: `${baseURL}/cv`,
          image: avatar,
        }}
      />

      <div className={styles.page}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Portfolio</p>
          <h1 className={styles.title}>Selected work</h1>
          <p className={styles.lede}>{PAGE_DESCRIPTION}</p>
        </header>

        <SelectedWork projects={projects} variant="work" />
      </div>
    </Column>
  );
}
