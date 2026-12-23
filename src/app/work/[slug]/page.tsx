import { RichText } from "@/components/RichText";
import { ScrollToHash } from "@/components/ScrollToHash";
import { HermesPipeline } from "@/components/pipeline/HermesPipeline";
import { baseURL, person, work } from "@/resources";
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
  // Once UI's Schema prepends baseURL to the main image, so pass a root-relative path.
  const schemaImage = imageUrl ? new URL(imageUrl, baseURL).pathname : "/images/og/preview.png";
  const relatedProjects = allProjects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <Column as="section" maxWidth="m" horizontal="center" gap="l">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={`${work.path}/${project.slug}`}
        title={project.title}
        description={project.description || ""}
        image={schemaImage}
        author={{
          name: tenant?.name || person.name,
          url: `${baseURL}/cv`,
          image: getImageUrl(tenant?.avatar) || `${baseURL}${person.avatar}`,
        }}
      />
      <Column maxWidth="s" gap="16" horizontal="center" align="center">
        <SmartLink href="/work">
          <Text variant="label-strong-m">Work</Text>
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
      {/* Interactive pipeline walkthrough (Hermes) */}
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
                <Heading as="p" variant="display-strong-m" align="center">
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
            More work
          </Heading>
          <Text
            variant="body-default-s"
            onBackground="neutral-weak"
            marginBottom="16"
            align="center"
          >
            Other selected case studies across ticketing, community accounting, market data, agent
            tooling, and more.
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
                        CASE STUDY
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
                      View case study →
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
