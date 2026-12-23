import { Blog, Gallery, Home, Newsletter, Person, Research, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Aayurt",
  lastName: "Shrestha",
  name: `Aayurt Shrestha`,
  role: "Software Engineer",
  avatar: "/images/avatar.jpg",
  email: "aayurtshrestha@gmail.com",
  location: "Asia/Kathmandu",
  languages: ["English", "Nepali"],
  // Resume/CV: leave empty to hide the Resume buttons. Either attach a CV in
  // the Payload admin (Tenants -> cv media field) or set a path here (and
  // place the file in public/, e.g. /cv/Aayurt-Shrestha-CV.pdf).
  resume: "",
};

// Single source of truth for availability copy. Keep this exact sentence on
// every surface that states availability (currently Home and CV).
const availability =
  "Open to PhD programs and engineering/research roles abroad; willing to relocate.";

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}&apos;s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/aayurt",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/aayurt-shrestha/",
    essential: true,
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/aayurts/",
    essential: false,
  },
  // {
  //   name: "Threads",
  //   icon: "threads",
  //   link: "https://www.threads.com/@once_ui",
  //   essential: true,
  // },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/preview.png",
  label: "Home",
  title: `${person.name} — Software Engineer`,
  description:
    "Software engineer working on reliable agentic systems. I've shipped production web and mobile platforms since 2019, and I write independent, self-published notes on verification, evaluation, and human oversight for autonomous agents.",
  headline: <>Software engineer working on reliable agentic systems.</>,
  subline: (
    <>
      I&apos;ve shipped production web and mobile platforms since 2019, and I write independent,
      self-published notes on verification, evaluation, and human oversight for autonomous agents.
    </>
  ),
  featured: {
    display: false,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Once UI</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/building-once-ui-a-customizable-design-system",
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Writing",
  title: "Writing",
  description: `Engineering write-ups and notes by ${person.name}.`,
  // Blog posts are managed in Payload CMS and fetched via src/utils/payload.ts.
  // The engineering archive is at /blog; the two research notes live on /research.
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Selected work – ${person.name}`,
  description: `Selected agent systems, production platforms, and open-source work by ${person.name}.`,
  // Projects are managed in Payload CMS and fetched via src/utils/payload.ts.
  // The featured set is listed on /work and /home.
};

const research: Research = {
  display: true,
  title: "Research Direction",
  description: (
    <>
      Independent notes on reliable agentic systems, verification, and human oversight — in software
      engineering and clinical AI.
    </>
  ),
  interests: [
    "Reliable Agentic Systems",
    "Software Verification & Testing",
    "Evaluation of LLM Agents",
    "Human Oversight in Clinical AI",
  ],
  // Peer-reviewed publications only: { title, venue, year, link? }
  publications: [],
  writing: [],
};

export { availability, blog, home, newsletter, person, research, social, work };
