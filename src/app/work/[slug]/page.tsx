import { RichText } from "@/components/RichText";
import { ScrollToHash } from "@/components/ScrollToHash";
import { AfnoPipeline } from "@/components/pipeline/AfnoPipeline";
import { AstroPipeline } from "@/components/pipeline/AstroPipeline";
import { EightEightFortyEightPipeline } from "@/components/pipeline/EightEightFortyEightPipeline";
import { HermesPipeline } from "@/components/pipeline/HermesPipeline";
import { NepsePipeline } from "@/components/pipeline/NepsePipeline";
import { SyasyahPipeline } from "@/components/pipeline/SyasyahPipeline";
import { about, baseURL, person, work } from "@/resources";
import { getImageUrl, getProjectBySlug, getProjects, getTenantBySlug } from "@/utils/payload";
import Link from "next/link";
import {
  Column,
  Grid,
  Heading,
  Line,
  List,
  ListItem,
  Media,
  Meta,
  Row,
  Schema,
  SmartLink,
  Tag,
  Text,
} from "@once-ui-system/core";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const projects = await getProjects();
  return projects.map((project) => ({
    slug: project.slug || "",
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}): Promise<Metadata> {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const project = await getProjectBySlug(slugPath);

  if (!project) return {};

  const imageUrl = project.images?.[0] ? getImageUrl(project.images[0]) : null;

  return Meta.generate({
    title: project.title,
    description: project.description || "",
    baseURL: baseURL,
    image: imageUrl || "/images/og/preview.png",
    path: `${work.path}/${project.slug}`,
  });
}

export default async function Project({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}) {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const [project, tenant, allProjects] = await Promise.all([
    getProjectBySlug(slugPath),
    getTenantBySlug(),
    getProjects(),
  ]);

  if (!project) {
    notFound();
  }

  const imageUrl = project.images?.[0] ? getImageUrl(project.images[0]) : null;
  const relatedProjects = allProjects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <Column as="section" maxWidth="m" horizontal="center" gap="l">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={`${work.path}/${project.slug}`}
        title={project.title}
        description={project.description || ""}
        image={imageUrl || "/images/og/preview.png"}
        author={{
          name: tenant?.name || person.name,
          url: `${baseURL}${about.path}`,
          image: getImageUrl(tenant?.avatar) || `${baseURL}${person.avatar}`,
        }}
      />
      <Column maxWidth="s" gap="16" horizontal="center" align="center">
        <SmartLink href="/work">
          <Text variant="label-strong-m">Projects</Text>
        </SmartLink>
        {project.timeframe && (
          <Text variant="body-default-xs" onBackground="neutral-weak" marginBottom="12">
            {!Number.isNaN(Date.parse(project.timeframe))
              ? new Date(project.timeframe).toLocaleString("en-us", {
                  month: "long",
                  year: "numeric",
                })
              : project.timeframe}
          </Text>
        )}
        <Heading variant="display-strong-m">{project.title}</Heading>
        {project.description && (
          <Text variant="body-default-l" onBackground="neutral-weak" align="center">
            {project.description}
          </Text>
        )}
      </Column>
      <Row marginBottom="16" horizontal="center" wrap>
        <Row gap="16" vertical="center" wrap>
          {project.client && (
            <Text variant="label-default-m" onBackground="brand-weak">
              Client: {project.client}
            </Text>
          )}
          {project.role && (
            <Tag variant="primary" radius="m">
              <Text variant="label-default-m" onBackground="neutral-weak">
                Role: {project.role}
              </Text>
            </Tag>
          )}
        </Row>
        {project.techStack && project.techStack.length > 0 && (
          <Row gap="8" wrap vertical="center">
            {project.techStack.map((t) => (
              <Tag key={t.id} variant="tertiary" radius="m">
                <Text variant="label-strong-s" onBackground="neutral-weak">
                  {t.tech}
                </Text>
              </Tag>
            ))}
          </Row>
        )}
      </Row>
      {(project.links?.liveUrl || project.links?.repoUrl) && (
        <Row marginBottom="32" horizontal="center" gap="16" wrap>
          {project.links.liveUrl && (
            <SmartLink
              suffixIcon="arrowUpRightFromSquare"
              style={{ width: "fit-content", margin: "0" }}
              href={project.links.liveUrl}
              target="_blank"
            >
              <Text variant="label-strong-m">Live demo</Text>
            </SmartLink>
          )}
          {project.links.repoUrl && (
            <SmartLink
              suffixIcon="arrowUpRightFromSquare"
              style={{ width: "fit-content", margin: "0" }}
              href={project.links.repoUrl}
              target="_blank"
            >
              <Text variant="label-strong-m">Source code</Text>
            </SmartLink>
          )}
        </Row>
      )}
      {/* Illustrative interactive pipeline walkthroughs */}
      {project.slug === "hermes" && (
        <Column fillWidth gap="12" marginY="16">
          <Row horizontal="between" vertical="center" fillWidth wrap gap="8">
            <Heading as="h2" variant="heading-strong-l">
              System Architecture &amp; Agentic DAG Walkthrough
            </Heading>
            <Tag variant="brand" radius="m">
              <Text variant="label-strong-s">Illustrative walkthrough</Text>
            </Tag>
          </Row>
          <Text variant="body-default-m" onBackground="neutral-weak">
            An illustrative walkthrough of the multi-agent execution pipeline. Click nodes to
            inspect intended responsibilities, or run the simulated dispatch to see how parallel
            workers and verification retries are represented. This is a schematic demo, not a live
            run.
          </Text>
          <div
            style={{
              borderRadius: "16px",
              overflow: "hidden",
              border: "1px solid var(--neutral-border-weak, rgba(128,128,128,0.2))",
            }}
          >
            <HermesPipeline />
          </div>
        </Column>
      )}

      {(project.slug === "afno-events" || project.slug === "afno") && (
        <Column fillWidth gap="12" marginY="16">
          <Row horizontal="between" vertical="center" fillWidth wrap gap="8">
            <Heading as="h2" variant="heading-strong-l">
              Multi-Platform Ticketing &amp; Door Check-In Walkthrough
            </Heading>
            <Tag variant="brand" radius="m">
              <Text variant="label-strong-s">Illustrative walkthrough</Text>
            </Tag>
          </Row>
          <Text variant="body-default-m" onBackground="neutral-weak">
            An illustrative walkthrough of the event lifecycle: Next.js 15 web discovery, the
            Flutter mobile app, Stripe multi-tier checkout, QR tickets, organiser dashboards, and
            the door scanner. The demo is schematic, not live event data.
          </Text>
          <div
            style={{
              borderRadius: "16px",
              overflow: "hidden",
              border: "1px solid var(--neutral-border-weak, rgba(128,128,128,0.2))",
            }}
          >
            <AfnoPipeline />
          </div>
        </Column>
      )}

      {project.slug === "syasyah-samaj" && (
        <Column fillWidth gap="12" marginY="16">
          <Row horizontal="between" vertical="center" fillWidth wrap gap="8">
            <Heading as="h2" variant="heading-strong-l">
              Community Billing, 10 Ilaka Books &amp; Offline-First Accounting
            </Heading>
            <Tag variant="brand" radius="m">
              <Text variant="label-strong-s">Illustrative walkthrough</Text>
            </Tag>
          </Row>
          <Text variant="body-default-m" onBackground="neutral-weak">
            An illustrative walkthrough of the ten Ilaka books, double-entry vouchers, IndexedDB
            outbox sync, and multilingual accounting UI. The demo is schematic, not live community
            records.
          </Text>
          <div
            style={{
              borderRadius: "16px",
              overflow: "hidden",
              border: "1px solid var(--neutral-border-weak, rgba(128,128,128,0.2))",
            }}
          >
            <SyasyahPipeline />
          </div>
        </Column>
      )}

      {project.slug === "astro-guru" && (
        <Column fillWidth gap="12" marginY="16">
          <Row horizontal="between" vertical="center" fillWidth wrap gap="8">
            <Heading as="h2" variant="heading-strong-l">
              Vedic Ephemeris &amp; LLM Chart Reasoning
            </Heading>
            <Tag variant="brand" radius="m">
              <Text variant="label-strong-s">Illustrative walkthrough</Text>
            </Tag>
          </Row>
          <Text variant="body-default-m" onBackground="neutral-weak">
            An illustrative walkthrough of the Vedic astrology app: sidereal chart calculations,
            house mapping, and the LLM chart Q&amp;A flow. The sample Q&amp;A is not a real chart
            reading, and this is a personal project, not astronomy research. Live web app:{" "}
            <a
              href="https://astro.ratosuryaonline.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--brand-on-background-strong, #a855f7)",
                textDecoration: "underline",
              }}
            >
              astro.ratosuryaonline.com
            </a>
          </Text>
          <div
            style={{
              borderRadius: "16px",
              overflow: "hidden",
              border: "1px solid var(--neutral-border-weak, rgba(128,128,128,0.2))",
            }}
          >
            <AstroPipeline />
          </div>
        </Column>
      )}

      {project.slug === "nepse-analyser" && (
        <Column fillWidth gap="12" marginY="16">
          <Row horizontal="between" vertical="center" fillWidth wrap gap="8">
            <Heading as="h2" variant="heading-strong-l">
              Nepse Pro Market Data &amp; AI Pipeline
            </Heading>
            <Tag variant="brand" radius="m">
              <Text variant="label-strong-s">Illustrative walkthrough</Text>
            </Tag>
          </Row>
          <Text variant="body-default-m" onBackground="neutral-weak">
            An illustrative walkthrough of the market-data path: Python ingestion and two-minute
            floor-sheet sync, PostgreSQL and Redis storage with WebSocket streaming, technical
            analysis and Gemini-assisted signals, and the Next.js public site and React admin. This
            is a schematic demo, not live market data; the project is educational and not investment
            advice. Live platform:{" "}
            <a
              href="https://nepse.ratosuryaonline.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--brand-on-background-strong, #10b981)",
                textDecoration: "underline",
              }}
            >
              nepse.ratosuryaonline.com
            </a>
          </Text>
          <div
            style={{
              borderRadius: "16px",
              overflow: "hidden",
              border: "1px solid var(--neutral-border-weak, rgba(128,128,128,0.2))",
            }}
          >
            <NepsePipeline />
          </div>
        </Column>
      )}

      {project.slug === "8848-ui" && (
        <Column fillWidth gap="12" marginY="16">
          <Row horizontal="between" vertical="center" fillWidth wrap gap="8">
            <Heading as="h2" variant="heading-strong-l">
              8848 UI — Mountain-Inspired Design System
            </Heading>
            <Tag variant="brand" radius="m">
              <Text variant="label-strong-s">Illustrative walkthrough</Text>
            </Tag>
          </Row>
          <Text variant="body-default-m" onBackground="neutral-weak">
            An illustrative walkthrough of the open-source design system: OKLCH token groups (Color
            / Elevation / Type / Radii), package details for all seven packages, a component
            browser, and install commands. Source:{" "}
            <a
              href="https://github.com/aayurt/8848-ui"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#3b82f6", textDecoration: "underline" }}
            >
              github.com/aayurt/8848-ui
            </a>
          </Text>
          <div
            style={{
              borderRadius: "16px",
              overflow: "hidden",
              border: "1px solid var(--neutral-border-weak, rgba(128,128,128,0.2))",
            }}
          >
            <EightEightFortyEightPipeline />
          </div>
        </Column>
      )}

      {imageUrl && (
        <Media priority aspectRatio="16 / 9" radius="m" alt={project.title} src={imageUrl} />
      )}
      {project.metrics && project.metrics.length > 0 && (
        <Column
          fillWidth
          horizontal="center"
          paddingY="24"
          marginY="16"
          style={{ borderRadius: "12px", background: "rgba(128, 128, 128, 0.08)" }}
        >
          <Grid
            columns={
              String(project.metrics.length > 3 ? 4 : project.metrics.length) as
                | "1"
                | "2"
                | "3"
                | "4"
            }
            s={{ columns: 1 }}
            fillWidth
            gap="24"
            paddingX="24"
          >
            {project.metrics.map((metric) => (
              <Column key={metric.id} horizontal="center" gap="4" fillWidth>
                <Heading variant="display-strong-m" align="center">
                  {metric.value}
                </Heading>
                <Text variant="label-default-s" onBackground="neutral-weak" align="center">
                  {metric.label}
                </Text>
              </Column>
            ))}
          </Grid>
        </Column>
      )}
      <Column style={{ margin: "auto" }} as="article" maxWidth="xs">
        {project.content && <RichText content={project.content} />}
      </Column>
      {project.features && project.features.length > 0 && (
        <Column fillWidth marginTop="32">
          <Heading as="h2" variant="heading-strong-xl" marginBottom="16">
            Key features
          </Heading>
          <Grid columns="2" s={{ columns: 1 }} fillWidth gap="16">
            {project.features.map((feature) => (
              <Column
                key={feature.id}
                fillWidth
                padding="l"
                gap="4"
                style={{ borderRadius: "12px", background: "rgba(128, 128, 128, 0.08)" }}
              >
                <Heading as="h3" variant="heading-strong-m">
                  {feature.title}
                </Heading>
                {feature.description && (
                  <Text variant="body-default-s" onBackground="neutral-weak">
                    {feature.description}
                  </Text>
                )}
              </Column>
            ))}
          </Grid>
        </Column>
      )}
      {project.benefits && project.benefits.length > 0 && (
        <Column fillWidth marginTop="32">
          <Heading as="h2" variant="heading-strong-xl" marginBottom="16">
            Design notes
          </Heading>
          <List as="ul">
            {project.benefits.map((b) => (
              <ListItem key={b.id} marginTop="4" marginBottom="8">
                <Text variant="body-default-m" onBackground="neutral-medium">
                  {b.benefit}
                </Text>
              </ListItem>
            ))}
          </List>
        </Column>
      )}
      {relatedProjects.length > 0 && (
        <Column fillWidth gap="24" horizontal="center" marginTop="48">
          <Line maxWidth="40" />
          <Heading as="h2" id="related-projects" variant="heading-strong-xl" marginBottom="8">
            More systems
          </Heading>
          <Text
            variant="body-default-s"
            onBackground="neutral-weak"
            marginBottom="16"
            align="center"
          >
            Selected systems across ticketing, community accounting, market data, agent tooling, and
            more.
          </Text>
          <Grid columns="2" s={{ columns: 1 }} fillWidth gap="20">
            {relatedProjects.map((item) => (
              <Link
                key={item.slug}
                href={`/work/${item.slug}`}
                style={{ textDecoration: "none", color: "inherit", display: "flex", width: "100%" }}
              >
                <Column
                  fillWidth
                  padding="24"
                  gap="16"
                  style={{
                    background: "var(--neutral-background-weak)",
                    border: "1px solid var(--neutral-border-medium)",
                    borderRadius: "var(--radius-xl)",
                    boxShadow: "0 2px 12px rgba(0, 0, 0, 0.04)",
                    transition: "transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease",
                  }}
                >
                  <Row horizontal="between" vertical="center" fillWidth>
                    <Tag variant="neutral" radius="full">
                      <Text
                        variant="label-default-xs"
                        style={{ fontFamily: "var(--font-mono, monospace)" }}
                      >
                        SYSTEM ARCHITECTURE
                      </Text>
                    </Tag>
                    {item.timeframe && (
                      <Text variant="label-default-xs" onBackground="neutral-weak">
                        {item.timeframe}
                      </Text>
                    )}
                  </Row>
                  <Heading as="h3" variant="heading-strong-m">
                    {item.title}
                  </Heading>
                  {item.description && (
                    <Text
                      variant="body-default-s"
                      onBackground="neutral-weak"
                      style={{
                        display: "-webkit-box",
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {item.description}
                    </Text>
                  )}
                  <Row vertical="center" gap="8" style={{ marginTop: "auto", paddingTop: "12px" }}>
                    <Text variant="label-strong-s" onBackground="neutral-strong">
                      View Case Study →
                    </Text>
                  </Row>
                </Column>
              </Link>
            ))}
          </Grid>
        </Column>
      )}
      <ScrollToHash />
    </Column>
  );
}
