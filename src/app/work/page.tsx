import React from "react";
import { about, baseURL, person } from "@/resources";
import { getImageUrl, getTenantBySlug } from "@/utils/payload";
import { Column, Heading, Meta, Schema, Text } from "@once-ui-system/core";
import { SystemsCatalog } from "@/components/work/SystemsCatalog";
import { SolutionsRails } from "@/components/solutions/SolutionsRails";

const PAGE_DESCRIPTION =
  "Selected systems and products: ticketing, community accounting, market data, agent tooling, and more.";
const OG_IMAGE = "/images/og/preview.png";

export async function generateMetadata() {
  const tenant = await getTenantBySlug();
  const name = tenant?.name || person.name;
  return Meta.generate({
    title: `Systems & Products Catalog – ${name}`,
    description: PAGE_DESCRIPTION,
    baseURL: baseURL,
    image: OG_IMAGE,
    path: "/work",
  });
}

export default async function Work() {
  const tenant = await getTenantBySlug();

  const name = tenant?.name || person.name;

  return (
    <Column fillWidth maxWidth="l" paddingY="24" horizontal="center">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={"/work"}
        title={`${name}'s Systems Catalog`}
        description={PAGE_DESCRIPTION}
        image={OG_IMAGE}
        author={{
          name: name,
          url: `${baseURL}${about.path}`,
          image: getImageUrl(tenant?.avatar) || `${baseURL}${person.avatar}`,
        }}
      />

      {/* Header */}
      <Column fillWidth horizontal="center" gap="s" marginBottom="l">
        <Text
          variant="label-default-s"
          onBackground="neutral-weak"
          style={{
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            fontFamily: "var(--font-mono, monospace)",
          }}
          align="center"
        >
          Engineering Systems &amp; Products
        </Text>
        <Heading variant="display-strong-m" align="center">
          Systems Catalog
        </Heading>
        <Text
          variant="body-default-l"
          onBackground="neutral-weak"
          align="center"
          style={{ maxWidth: "680px" }}
          wrap="balance"
        >
          Selected systems and products: ticketing, community accounting, market data, agent
          tooling, and more.
        </Text>
      </Column>

      {/* Filterable 2-Column Systems Catalog (Variant 10) */}
      <SystemsCatalog />

      {/* Engineering Solutions & Patterns Rails */}
      <Column fillWidth gap="l" marginTop="48">
        <Column fillWidth gap="s">
          <Text
            variant="label-default-s"
            onBackground="neutral-weak"
            style={{
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              fontFamily: "var(--font-mono, monospace)",
            }}
            align="center"
          >
            Architectural Blueprints
          </Text>
          <Heading variant="heading-strong-xl" align="center">
            Engineering Solutions &amp; Patterns
          </Heading>
          <Text variant="body-default-m" onBackground="neutral-weak" align="center" wrap="balance">
            Concrete problem-to-architecture patterns and reference implementations.
          </Text>
        </Column>
        <SolutionsRails />
      </Column>
    </Column>
  );
}
