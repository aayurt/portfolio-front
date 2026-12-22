import {
  Mailchimp,
  ProductBento,
  RecruiterDossier,
  ResearchFeed,
  SolutionsRails,
} from "@/components";
import PatienceImage from "@/components/patienceImage";
import { baseURL, home, person, research, routes } from "@/resources";
import { getImageUrl, getPosts, getTenantBySlug } from "@/utils/payload";
import {
  Avatar,
  Button,
  Column,
  Heading,
  Meta,
  RevealFx,
  Row,
  Schema,
  Tag,
  Text,
} from "@once-ui-system/core";

export async function generateMetadata() {
  const data = await getTenantBySlug();

  return Meta.generate({
    title: data?.name ? `${data.name} — Software Engineer & Applied AI` : home.title,
    description: data?.intro?.introDescription || home.description,
    baseURL: baseURL,
    path: "/",
    image: getImageUrl(data?.avatar) || home.image,
  });
}

export default async function Home() {
  const [data, posts] = await Promise.all([
    getTenantBySlug(),
    getPosts().then((p) =>
      p.sort(
        (a, b) => new Date(b.publishedAt || "").getTime() - new Date(a.publishedAt || "").getTime(),
      ),
    ),
  ]);

  const cvUrl = data?.cv ? getImageUrl(data.cv) : person.resume;

  return (
    <Column maxWidth="l" gap="xl" paddingY="12" horizontal="center">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={"/"}
        title={data?.name || home.title}
        description={data?.intro?.introDescription || home.description}
        image={getImageUrl(data?.avatar) || `${baseURL}${home.image}`}
        author={{
          name: data?.name || "User",
          url: `${baseURL}/about`,
          image: getImageUrl(data?.avatar) || `${baseURL}${person.avatar}`,
        }}
      />

      {/* Hero Section */}
      <Column fillWidth horizontal="center" gap="m">
        <Column maxWidth="s" horizontal="center" align="center">
          <PatienceImage width="10rem" height="10rem" />
          <Tag
            variant="neutral"
            size="m"
            style={{
              display: "inline-block",
              padding: "4px 12px",
              borderRadius: 9999,
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.06em",
              fontFamily: "var(--font-mono, monospace)",
              background: "rgba(0,180,216,0.12)",
              border: "1px solid rgba(0,180,216,0.3)",
              color: "#0891b2",
              marginTop: "8px",
              marginBottom: "8px",
            }}
          >
            Software Engineer · Applied AI &amp; Systems
          </Tag>
          <RevealFx translateY="4" fillWidth horizontal="center" paddingBottom="12">
            <Heading wrap="balance" variant="display-strong-l" align="center">
              {data?.intro?.intro || "I build things that matter"}
            </Heading>
          </RevealFx>
          <RevealFx translateY="8" delay={0.2} fillWidth horizontal="center" paddingBottom="24">
            <Text
              wrap="balance"
              onBackground="neutral-weak"
              variant="heading-default-xl"
              align="center"
            >
              {data?.intro?.introDescription ||
                "Software engineer building reliable AI systems, production platforms, and independent research notes."}
            </Text>
          </RevealFx>
          <RevealFx paddingTop="12" delay={0.4} horizontal="center" paddingLeft="12">
            <Row gap="12" wrap horizontal="center">
              <Button
                id="about"
                data-border="rounded"
                href={"/about"}
                variant="secondary"
                size="m"
                weight="default"
                arrowIcon
              >
                <Row gap="8" vertical="center" paddingRight="4">
                  <Avatar
                    marginRight="8"
                    style={{ marginLeft: "-0.75rem" }}
                    src={getImageUrl(data?.avatar)}
                    size="m"
                    aria-hidden="true"
                  />
                  About Me - {data?.name}
                </Row>
              </Button>
              <Button
                href="/academic"
                variant="secondary"
                size="m"
                weight="default"
                prefixIcon="document"
              >
                Academic CV
              </Button>
              {cvUrl && (
                <Button
                  href={cvUrl}
                  variant="secondary"
                  size="m"
                  weight="default"
                  prefixIcon="document"
                  target="_blank"
                >
                  <Row gap="8" vertical="center" paddingRight="4">
                    Download CV (PDF)
                  </Row>
                </Button>
              )}
            </Row>
          </RevealFx>
        </Column>

        <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
          <RecruiterDossier
            email={data?.contactInfo?.email || data?.email || person.email}
            githubUrl={
              (data?.socialMedia as Record<string, string>)?.github || "https://github.com/aayurt"
            }
            linkedinUrl={
              (data?.socialMedia as Record<string, string>)?.linkedin ||
              "https://www.linkedin.com/in/aayurt-shrestha/"
            }
          />
        </div>
      </Column>

      {/* Products Section with Interactive Bento Grid */}
      <Column fillWidth gap="l">
        <Column fillWidth gap="s">
          <Heading variant="heading-strong-xl" align="center">
            Selected Systems & Products
          </Heading>
          <Text variant="body-default-m" onBackground="neutral-weak" align="center" wrap="balance">
            Agent tooling, event ticketing, offline-first community accounting, market data, and an
            open-source design system.
          </Text>
        </Column>
        <ProductBento />
      </Column>

      {/* Solutions Section — Pattern-to-Architecture Rails */}
      <Column fillWidth gap="l">
        <Column fillWidth gap="s">
          <Heading variant="heading-strong-xl" align="center">
            Engineering Approach
          </Heading>
          <Text variant="body-default-m" onBackground="neutral-weak" align="center" wrap="balance">
            Reusable patterns: multi-tenant platforms, LLM and data pipelines, and offline-first
            synchronization.
          </Text>
        </Column>
        <SolutionsRails />
      </Column>

      {/* Research direction */}
      {research.display && (
        <Column fillWidth gap="xl">
          <Column fillWidth gap="s">
            <Heading variant="heading-strong-xl" align="center">
              {research.title}
            </Heading>
            <Text
              variant="body-default-m"
              onBackground="neutral-weak"
              align="center"
              wrap="balance"
            >
              {research.description}
            </Text>
          </Column>
          <Column fillWidth gap="l" horizontal="center">
            {research.interests.length > 0 && (
              <Row gap="8" wrap horizontal="center">
                {research.interests.map((interest) => (
                  <Tag key={interest} variant="secondary" size="l">
                    <Text variant="label-strong-s" onBackground="neutral-weak">
                      {interest}
                    </Text>
                  </Tag>
                ))}
              </Row>
            )}
            <Row gap="12" wrap horizontal="center" paddingTop="s">
              <Button href="/academic" variant="secondary" prefixIcon="document">
                Academic CV
              </Button>
              <Button href="/research" variant="secondary">
                Research notes &amp; agenda
              </Button>
            </Row>
          </Column>
        </Column>
      )}

      {/* Notes and writing */}
      {routes["/blog"] && posts.length > 0 && (
        <Column fillWidth gap="l">
          <Column fillWidth gap="s">
            <Heading variant="heading-strong-xl" align="center">
              Research Notes &amp; Writing
            </Heading>
            <Text
              variant="body-default-m"
              onBackground="neutral-weak"
              align="center"
              wrap="balance"
            >
              Engineering write-ups and exploratory research notes on reliable agentic systems,
              software verification, and engineering practice. Research notes are self-published and
              have not been peer reviewed.
            </Text>
          </Column>
          <ResearchFeed posts={posts} tenant={data} />
        </Column>
      )}

      <Mailchimp />
    </Column>
  );
}
