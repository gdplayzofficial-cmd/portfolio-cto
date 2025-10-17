export type Project = {
  id: string;
  name: string;
  headline: string;
  description: string;
  tech: string[];
  links: {
    github?: string;
    demo?: string;
  };
};

export const projects: Project[] = [
  {
    id: "scrapx",
    name: "ScrapX",
    headline: "AI-powered e-waste pickup orchestration platform",
    description:
      "Scheduling engine that automates e-waste pickups, optimizes routes for field agents, and classifies items with on-device computer vision.",
    tech: ["React", "Next.js", "FastAPI", "TensorFlow", "PostgreSQL"],
    links: {
      github: "https://github.com/placeholder/scrapx",
      demo: "https://scrapx.app",
    },
  },
  {
    id: "yt-speech-extractor",
    name: "YouTube Speech Extractor",
    headline: "Capture, transcribe, and summarize long-form videos",
    description:
      "Serverless pipeline that downloads YouTube videos on demand, extracts clean transcripts, and uses LLM summarization tailored to user prompts.",
    tech: ["Next.js", "OpenAI", "Whisper", "Redis", "Vercel"],
    links: {
      github: "https://github.com/placeholder/youtube-speech-extractor",
      demo: "https://speech-extractor.ai",
    },
  },
  {
    id: "influencer-agent",
    name: "Influencer Monitoring Agent",
    headline: "GenAI agent for real-time brand intelligence",
    description:
      "Multi-agent system that tracks creators across social platforms, detects campaign mentions, and surfaces actionable marketing insights in realtime dashboards.",
    tech: ["LangChain", "Python", "Supabase", "Next.js", "Temporal"],
    links: {
      github: "https://github.com/placeholder/influencer-monitor",
    },
  },
  {
    id: "shorts-auto-builder",
    name: "YouTube Shorts Auto-Builder",
    headline: "Fully automated Shorts creation pipeline",
    description:
      "Automates sourcing, editing, and publishing of Shorts with smart clip selection, brand overlays, and scheduled pushes to multiple channels.",
    tech: ["FFmpeg", "Remotion", "Next.js", "AWS Lambda"],
    links: {
      github: "https://github.com/placeholder/shorts-auto-builder",
    },
  },
  {
    id: "android-portfolio",
    name: "Portfolio Template",
    headline: "Android 17-inspired portfolio starter kit",
    description:
      "Open-source template blending Material You dynamics with glassmorphism, Framer Motion micro-interactions, and instant deploy workflows.",
    tech: ["Next.js", "TailwindCSS", "Framer Motion", "shadcn/ui"],
    links: {
      github: "https://github.com/placeholder/android-portfolio",
      demo: "https://android17-portfolio.dev",
    },
  },
  {
    id: "scrapx-mobile",
    name: "ScrapX Mobile",
    headline: "Web-to-app PWA with offline-first camera support",
    description:
      "Modern PWA with adaptive Android styling, offline capture flows, and background sync for low-connectivity collection teams.",
    tech: ["Next.js", "Capacitor", "Workbox", "TypeScript"],
    links: {
      demo: "https://scrapx-mobile.app",
    },
  },
];
