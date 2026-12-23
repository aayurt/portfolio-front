import { ResearchFeed } from "@/components/blog/ResearchFeed";
import { baseURL, person } from "@/resources";
import { getImageUrl, getPosts, getTenantBySlug } from "@/utils/payload";
import { Column, Heading, Meta, Schema, Text } from "@once-ui-system/core";

const pageTitle = "Writing & Research Notes";
const pageDescription =
  "Engineering write-ups and self-published research notes by Aayurt Shrestha on reliable agentic systems, software verification, and human oversight.";

export async function generateMetadata() {
  const tenant = await getTenantBySlug();
  const name = tenant?.name || person.name;
  return Meta.generate({
    title: `${name} | ${pageTitle}`,
    description: pageDescription,
    baseURL,
    image: "/images/og/preview.png",
    path: "/blog",
  });
}

export default async function Blog() {
  const tenant = await getTenantBySlug();
  const posts = await getPosts();

  return (
    <Column fillWidth maxWidth="l" paddingY="24" paddingX="16" horizontal="center" gap="32">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={`${tenant?.name || person.name} — ${pageTitle}`}
        description={pageDescription}
        path="/blog"
        image="/images/og/preview.png"
        author={{
          name: tenant?.name || person.name,
          url: baseURL,
          image: getImageUrl(tenant?.avatar) || `${baseURL}${person.avatar}`,
        }}
      />

      <Column fillWidth gap="8" horizontal="center" style={{ textAlign: "center" }}>
        <Text
          variant="code-default-s"
          onBackground="neutral-weak"
          style={{
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            fontFamily: "var(--font-mono, monospace)",
          }}
        >
          NOTES &amp; WRITING
        </Text>
        <Heading variant="display-strong-s" align="center">
          {pageTitle}
        </Heading>
        <Text
          variant="body-default-m"
          onBackground="neutral-weak"
          align="center"
          wrap="balance"
          style={{ maxWidth: "680px" }}
        >
          Engineering write-ups and exploratory research notes on reliable agentic systems, software
          verification, and human oversight. Research notes are self-published and have not been
          peer reviewed.
        </Text>
      </Column>

      <ResearchFeed posts={posts} tenant={tenant} />
    </Column>
  );
}
