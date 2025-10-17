export const defaultSiteUrl = process.env.META_SITE_URL ?? "https://ganesh-deshmukh.dev";

export const siteConfig = {
  name: process.env.META_TITLE ?? "Ganesh Deshmukh — AI & Full-Stack Engineer",
  description:
    process.env.META_DESCRIPTION ??
    "AI & full-stack engineer crafting scalable web applications and practical machine learning systems with an Android 17 aesthetic.",
  ogImage: "/og.png",
  author: "Ganesh Deshmukh",
  role: "AI & Full-Stack Engineer",
  url: defaultSiteUrl,
  keywords: [
    "Ganesh Deshmukh",
    "AI engineer",
    "Full-stack developer",
    "Android 17 design",
    "Framer Motion",
    "Next.js portfolio",
  ],
  links: {
    github: "https://github.com/ganesh-deshmukh",
    linkedin: "https://www.linkedin.com/in/ganesh-deshmukh",
    x: "https://x.com/ganesh_ds",
    email: "mailto:ganesh.deshmukh@example.com",
    resume: "/Ganesh_Deshmukh_Resume.pdf",
  },
};

export type SiteConfig = typeof siteConfig;
