import { ResearchFeed } from "@/components/blog/ResearchFeed";
import { baseURL, person } from "@/resources";
import { isResearchNote } from "@/utils/noteKind";
import { getImageUrl, getPosts, getTenantBySlug } from "@/utils/payload";
import { Column, Heading, Meta, Schema, Text } from "@once-ui-system/core";

const pageTitle = "Writing";
const pageDescription =
  "Engineering write-ups and notes by Aayurt Shrestha on deployment, tooling, and applied AI.";

export async function generateMetadata() {
  const tenant = await getTenantBySlug();
  const name = tenant?.name || person.name;
  return Meta.generate({
    title: `${pageTitle} — ${name}`,
    description: pageDescription,
    baseURL,
    image: "/images/og/preview.png",
    path: "/blog",
  });
}

export default async function Blog() {
  const tenant = await getTenantBySlug();
  const posts = (await getPosts()).filter((post) => !isResearchNote(post.slug));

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
          url: `${baseURL}/cv`,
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
          WRITING ARCHIVE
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
          Engineering write-ups and notes on deployment, tooling, and applied AI.
        </Text>
      </Column>

      <ResearchFeed posts={posts} tenant={tenant} showLabel={false} />
    </Column>
  );
}
