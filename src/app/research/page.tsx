import type { Metadata } from "next";

import { ResearchFeed } from "@/components/blog/ResearchFeed";
import { baseURL, person, research as researchConfig } from "@/resources";
import { isResearchNote } from "@/utils/noteKind";
import { getPosts, getTenantBySlug } from "@/utils/payload";
import { Button, Column, Heading, Line, Meta, Row, Tag, Text } from "@once-ui-system/core";

const pageDescription =
  "Independent research notes and open questions on reliable agentic systems, software verification, and human oversight.";

const researchQuestions = [
  "How can we check agentic software systems when their outputs are non-deterministic and their actions span many tools?",
  "Which combinations of tests, static analysis, sandboxing, and human review make autonomous code changes trustworthy?",
  "When should a clinical AI system defer to a clinician, and how should that handoff be evaluated?",
  "How can we measure agentic reliability on realistic software work rather than curated demonstrations?",
];

export async function generateMetadata(): Promise<Metadata> {
  return Meta.generate({
    title: "Research — Aayurt Shrestha",
    description: pageDescription,
    baseURL,
    image: "/images/og/preview.png",
    path: "/research",
  });
}

export default async function Research() {
  const [tenant, posts] = await Promise.all([getTenantBySlug(), getPosts()]);
  const researchNotes = posts.filter((post) => isResearchNote(post.slug));
  const email = tenant?.contactInfo?.email || tenant?.email || person.email;

  return (
    <Column fillWidth maxWidth="l" horizontal="center" paddingY="48" gap="xl">
      <Column fillWidth horizontal="center" gap="s">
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
          Independent Research
        </Text>
        <Heading variant="display-strong-m" align="center">
          Research Notes &amp; Agenda
        </Heading>
        <Text
          variant="body-default-l"
          onBackground="neutral-weak"
          align="center"
          style={{ maxWidth: "720px" }}
          wrap="balance"
        >
          I study how autonomous AI systems can be made reliable enough to trust with real software
          and high-stakes decisions. My current focus is verification, evaluation, and human
          oversight for agentic systems, especially in software engineering and clinical care.
        </Text>
      </Column>

      <div
        style={{
          border: "1px solid var(--neutral-border-weak)",
          borderRadius: "var(--radius-l)",
          background: "var(--neutral-background-weak)",
          padding: "20px 24px",
          maxWidth: "760px",
          width: "100%",
        }}
      >
        <Text variant="body-default-s" onBackground="neutral-weak">
          <strong>Scope and status.</strong> The pieces below are self-published work in progress.
          They are not peer-reviewed publications, and they describe open questions and proposed
          approaches rather than completed experiments.
        </Text>
      </div>

      <Column fillWidth gap="l" horizontal="center">
        <Heading variant="heading-strong-m" align="center">
          Current questions
        </Heading>
        <ol
          style={{
            display: "grid",
            gap: "14px",
            margin: 0,
            paddingLeft: "1.25rem",
            maxWidth: "760px",
          }}
        >
          {researchQuestions.map((question) => (
            <li key={question}>
              <Text variant="body-default-m">{question}</Text>
            </li>
          ))}
        </ol>
      </Column>

      {researchConfig.interests?.length > 0 && (
        <Column fillWidth horizontal="center" gap="s">
          <Heading variant="heading-strong-m" align="center">
            Interests
          </Heading>
          <Row horizontal="center" gap="s" wrap>
            {researchConfig.interests.map((interest) => (
              <Tag key={interest} variant="secondary" size="l">
                <Text variant="label-strong-s" onBackground="neutral-weak">
                  {interest}
                </Text>
              </Tag>
            ))}
          </Row>
        </Column>
      )}

      <Line maxWidth={60} />

      <Column fillWidth gap="l" horizontal="center">
        <Column gap="s" horizontal="center">
          <Heading variant="heading-strong-xl" align="center">
            Research notes
          </Heading>
          <Text variant="body-default-s" onBackground="neutral-weak" align="center" wrap="balance">
            Working notes, updated as the questions develop.
          </Text>
        </Column>
        <ResearchFeed posts={researchNotes} tenant={tenant} showLabel={false} />
      </Column>

      <Column fillWidth gap="m" horizontal="center" align="center" paddingTop="l">
        <Heading variant="heading-strong-m" align="center">
          Open to PhD programs and research roles
        </Heading>
        <Text
          variant="body-default-m"
          onBackground="neutral-weak"
          align="center"
          wrap="balance"
          style={{ maxWidth: "680px" }}
        >
          I am interested in PhD opportunities and research or engineering roles abroad,
          particularly on reliable agentic systems, verification, and human–AI collaboration. For a
          full record of education and experience, see my academic CV.
        </Text>
        <Row gap="12" wrap horizontal="center" paddingTop="s">
          <Button href="/academic" variant="secondary" prefixIcon="document">
            Academic CV
          </Button>
          <Button href={`mailto:${email}`} variant="secondary">
            Email me
          </Button>
        </Row>
      </Column>
    </Column>
  );
}
