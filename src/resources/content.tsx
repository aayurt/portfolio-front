import { Blog, Gallery, Home, Person, Social, Work } from "@/types";

const person: Person = {
  firstName: "Aayurt",
  lastName: "Shrestha",
  name: `Aayurt Shrestha`,
  role: "Software Engineer",
  avatar: "/images/avatar.jpg",
  email: "aayurtshrestha@gmail.com",
  location: "Asia/Kathmandu",
  languages: ["English", "Nepali"],
};

// Single source of truth for availability copy. Keep this exact sentence on
// every surface that states availability (currently Home and CV).
const availability =
  "Open to PhD programs and engineering/research roles abroad; willing to relocate.";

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

export { availability, blog, home, person, social, work };
