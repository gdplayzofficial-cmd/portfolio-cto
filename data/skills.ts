export type SkillCategory = {
  title: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "TailwindCSS",
      "Shadcn/UI",
      "GraphQL",
      "Web Animations",
      "Progressive Web Apps",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "FastAPI",
      "PostgreSQL",
      "MongoDB",
      "Serverless",
      "gRPC",
      "Redis",
      "Event-Driven Systems",
    ],
  },
  {
    title: "AI / ML",
    items: [
      "TensorFlow",
      "PyTorch",
      "LangChain",
      "OpenAI APIs",
      "Vector Search",
      "Computer Vision",
      "MLOps",
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "Vercel",
      "AWS",
      "Docker",
      "CI/CD",
      "Kubernetes",
      "Terraform",
      "Edge Functions",
    ],
  },
  {
    title: "Tools",
    items: [
      "Framer Motion",
      "Figma",
      "Storybook",
      "Sentry",
      "Notion",
      "Jira",
      "Linear",
    ],
  },
];
