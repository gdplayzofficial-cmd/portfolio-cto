# Ganesh Deshmukh — Android 17 Portfolio

A deploy-ready personal portfolio crafted with **Next.js 14**, **TailwindCSS**, **shadcn/ui**, and **Framer Motion**, inspired by Android 16/17 aesthetics. It blends Material You dynamic theming, glassmorphism, and cinematic micro-interactions to highlight Ganesh Deshmukh’s AI and full-stack work. Optimised for Vercel deployment.

## ✨ Features

- **Material You theming** with automatic system preference detection and manual toggle.
- **Dynamic accent palette** generated from Material Design color utilities with glassmorphic surfaces.
- **Sectioned single-page experience** (Hero, About, Projects, Skills, Contact) built with the Next.js App Router.
- **Framer Motion animations** for ambient gradients, tilt/parallax, reveal transitions, and toasts.
- **shadcn/ui component system** (Button, Card, Dialog, Badge, Tabs, Tooltip, Sheet, Toast, etc.).
- **Dialog-powered project details** with gradient hovers, soft shadows, and gradient borders.
- **Material-style skill chips** in an auto-scrolling marquee.
- **Formspree-powered contact form** with validation, toasts, and graceful fallbacks.
- SEO-ready metadata, Open Graph/Twitter tags, dynamic sitemap, and robots configuration.

## 🧱 Tech Stack

- [Next.js 14](https://nextjs.org) (App Router)
- [React 18](https://react.dev)
- [TailwindCSS 3](https://tailwindcss.com) with `@tailwindcss/typography` & `tailwindcss-animate`
- [shadcn/ui](https://ui.shadcn.com) + Radix primitives
- [Framer Motion](https://www.framer.com/motion)
- [Lucide Icons](https://lucide.dev)
- [Material color utilities](https://github.com/material-foundation/material-color-utilities) for palette generation

## 📁 Directory Structure

```
└── app
    ├── (routes)/page.tsx      # Primary landing page
    ├── api/contact/route.ts   # Formspree proxy endpoint
    ├── globals.css            # Tailwind layers & CSS variables
    ├── layout.tsx             # Fonts, providers, metadata
    ├── robots.ts / sitemap.ts # SEO routes
├── components
│   ├── providers              # Global providers (theme)
│   ├── shared                 # Portfolio sections & UI helpers
│   └── ui                     # shadcn/ui component implementations
├── data                       # Projects and skills data sources
├── hooks                      # Custom hooks (scroll spy, etc.)
├── lib                        # Utilities, theme palette, site config
├── public                     # Placeholder assets (OG image, resume, icons)
├── styles                     # Reserved for extra style modules
└── tailwind.config.ts
```

## 🚀 Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Create an environment file**
   ```bash
   cp .env.example .env.local
   ```
   Fill in `FORMSPREE_ENDPOINT` if you have a Formspree form. Without it, the contact form will show a graceful error toast.

3. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the site.

4. **Lint the project**
   ```bash
   npm run lint
   ```

5. **Build for production**
   ```bash
   npm run build
   npm start
   ```

## ☁️ Deploying to Vercel

This project is deployment-ready. Connect the repository to [Vercel](https://vercel.com), add any environment variables under **Project Settings → Environment Variables**, and trigger a deploy. No build-time secrets are required.

## 🔧 Configuration Notes

- **Contact form**: `FORMSPREE_ENDPOINT` is proxied through `/api/contact` so the secret stays server-side.
- **Metadata overrides**: `META_SITE_URL`, `META_TITLE`, and `META_DESCRIPTION` can be set in the environment to tailor SEO.
- **Assets**: Replace placeholders in `/public` (logo, OG image, resume PDF, favicon) with production-ready assets when available.

## 📈 Lighthouse Targets

The layout, animations, and lazy-loading are optimised for Lighthouse scores ≥ 90 across Performance, Accessibility, Best Practices, and SEO. For best real-world scores, ensure production images, copy, and analytics scripts follow the same quality bar.

---

Built with 💚 for the future-facing work of Ganesh Deshmukh.
