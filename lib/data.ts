// Sample portfolio content (synthetic data). Edit these values to personalise the site.

export const profile = {
  name: "Sainath S",
  role: "MCA Student | Aspiring Full-Stack Developer",
  intro:
    "I am a Master of Computer Applications student at PES University, Bengaluru. " +
    "I enjoy building clean, responsive web applications with Next.js, React and TypeScript.",
  email: "sainath.portfolio@example.com",
  location: "Bengaluru, India",
};

export type Skill = {
  name: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
};

export const skills: Skill[] = [
  { name: "HTML & CSS", level: "Advanced", description: "Semantic markup, Flexbox, Grid and responsive layouts." },
  { name: "JavaScript", level: "Intermediate", description: "ES6+, DOM handling, async/await and the Fetch API." },
  { name: "TypeScript", level: "Intermediate", description: "Typed components, interfaces and safer refactoring." },
  { name: "React", level: "Intermediate", description: "Components, props, state and hooks." },
  { name: "Next.js", level: "Intermediate", description: "App Router, file-based routing and server components." },
  { name: "Java", level: "Advanced", description: "OOP, collections, JDBC and Hibernate." },
  { name: "SQL", level: "Intermediate", description: "PostgreSQL / MySQL queries, joins and normalisation." },
  { name: "Git & GitHub", level: "Intermediate", description: "Branching, commits and deploying through Vercel." },
];

export type Project = {
  title: string;
  description: string;
  tech: string[];
};

export const projects: Project[] = [
  {
    title: "Personal Portfolio",
    description: "This responsive multi-page portfolio built with the Next.js App Router and CSS Modules.",
    tech: ["Next.js", "TypeScript", "CSS Modules"],
  },
  {
    title: "Library Management System",
    description: "A Java desktop application to issue, return and track books with a relational database.",
    tech: ["Java", "JDBC", "MySQL"],
  },
  {
    title: "Weather Dashboard",
    description: "A small web page that searches a city and displays current weather details.",
    tech: ["HTML", "CSS", "JavaScript"],
  },
];
