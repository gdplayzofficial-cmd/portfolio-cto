"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, Send, Sparkles, UserRound, Workflow } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AmbientBackground } from "@/components/shared/ambient-background";
import { TiltCard } from "@/components/shared/tilt-card";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const quickLinks = [
  {
    title: "Projects",
    description: "Case studies with AI-heavy stacks",
    href: "#projects",
    icon: <Workflow className="h-5 w-5" />,
  },
  {
    title: "Skills",
    description: "Tooling across product delivery",
    href: "#skills",
    icon: <Sparkles className="h-5 w-5" />,
  },
  {
    title: "Contact",
    description: "Let’s build something futuristic",
    href: "#contact",
    icon: <Send className="h-5 w-5" />,
  },
  {
    title: "Resume",
    description: "Experience & highlights",
    href: siteConfig.links.resume,
    icon: <UserRound className="h-5 w-5" />,
    external: true,
  },
] as const;

const heroVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

export const HeroSection = () => {
  return (
    <section id="home" className="relative isolate overflow-hidden pt-28 pb-24 sm:pt-32 lg:pb-32">
      <AmbientBackground />
      <div className="container relative z-10 grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
        <div className="flex flex-col gap-8">
          <motion.div
            initial="hidden"
            animate="visible"
            custom={0.05}
            variants={heroVariants}
            className="flex flex-col gap-4"
          >
            <Badge variant="secondary" className="w-fit bg-accent/20 text-accent">
              Android 17 inspired portfolio
            </Badge>
            <motion.h1
              className="text-balance text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              Ganesh Deshmukh
              <span className="block text-xl font-medium text-foreground/70 sm:text-2xl">
                AI &amp; Full-Stack Engineer — building scalable web apps &amp; practical ML systems
              </span>
            </motion.h1>
            <p className="max-w-2xl text-base text-foreground/75 sm:text-lg">
              From concept to production, I craft resilient product experiences with ambient intelligence,
              edge-ready performance, and Android-inspired polish. Every interaction in this portfolio nods to
              Material You dynamics fused with modern glassmorphism.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            custom={0.15}
            variants={heroVariants}
            className="flex flex-wrap items-center gap-4"
          >
            <Button asChild size="lg">
              <Link href="#projects" aria-label="Browse highlighted projects">
                Explore projects
                <ArrowDownRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="glass" size="lg" className="relative overflow-hidden">
              <Link href="#contact" aria-label="Open contact section">
                Let’s collaborate
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            custom={0.25}
            variants={heroVariants}
            className="grid gap-4 sm:grid-cols-2"
          >
            {quickLinks.map((link, index) => (
              <TiltCard key={link.title} className={cn("quick-link-card", index % 2 === 1 && "delay-75")}>                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 200, damping: 16 }}
                  className="relative flex h-full flex-col gap-3 p-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/15 text-accent shadow-inner shadow-accent/10">
                    {link.icon}
                  </div>
                  <div className="space-y-1">
                    <p className="text-base font-semibold text-foreground">{link.title}</p>
                    <p className="text-sm text-foreground/65">{link.description}</p>
                  </div>
                  <span className="mt-auto inline-flex items-center text-sm font-medium text-accent">
                    {link.title === "Resume" ? "View document" : "Jump"}
                    <ArrowDownRight className="ml-1 h-4 w-4" />
                  </span>
                  <Link
                    href={link.href}
                    prefetch={false}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="absolute inset-0"
                    aria-label={`Go to ${link.title}`}
                  />
                </motion.div>
              </TiltCard>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          custom={0.2}
          variants={heroVariants}
          className="relative flex items-center justify-center"
        >
          <DecorativeOrbit />
        </motion.div>
      </div>
    </section>
  );
};

const DecorativeOrbit = () => {
  const rings = [
    "h-72 w-72",
    "h-96 w-96",
    "h-[420px] w-[420px]",
  ];

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="absolute inset-auto flex h-56 w-56 items-center justify-center rounded-[46px] border border-border/60 bg-card/70 p-8 text-center shadow-soft backdrop-blur-2xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm font-medium text-foreground/75"
        >
          Delivering immersive Android-inspired experiences with dependable full-stack foundations.
        </motion.p>
      </div>
      {rings.map((size, index) => (
        <motion.span
          key={size}
          className={cn(
            "pointer-events-none rounded-full border border-accent/20",
            size,
          )}
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{
            opacity: [0.4, 0.75, 0.4],
            scale: [0.9, 1, 0.95],
          }}
          transition={{
            duration: 6 + index * 1.2,
            delay: index * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};
