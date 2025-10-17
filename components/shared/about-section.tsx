"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TiltCard } from "@/components/shared/tilt-card";
import { siteConfig } from "@/lib/site-config";

const paragraphs = [
  "I build tactile experiences that merge Android's Material You language with highly-performant web stacks.",
  "Across startups and enterprise teams I’ve delivered AI-enhanced products — from real-time analytics dashboards to fully automated content pipelines.",
  "My sweet spot lives where beautiful interactions meet maintainable engineering systems.",
];

export const AboutSection = () => {
  const bio = useMemo(() => paragraphs, []);

  return (
    <section id="about" className="relative py-24 sm:py-28 lg:py-32">
      <div className="container grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.4 }}
          className="space-y-6"
        >
          <Badge variant="outline" className="border-accent/40 text-accent">
            About
          </Badge>
          <h2 className="text-balance text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            Engineering for immersive, intelligent experiences
          </h2>
          <div className="space-y-4 text-base text-foreground/70">
            {bio.map((paragraph, index) => (
              <motion.p
                key={paragraph}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, amount: 0.6 }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
          <div className="pt-2">
            <RippleResumeButton />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.4 }}
          className="flex justify-center"
        >
          <TiltCard className="w-full max-w-sm">
            <div className="relative w-full overflow-hidden rounded-[32px] border border-border/60 bg-card/60 shadow-soft">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(108,92,231,0.25),transparent_60%)]" />
              <Image
                src="/avatar.png"
                alt="Ganesh Deshmukh portrait"
                width={480}
                height={560}
                className="relative z-10 h-auto w-full object-cover mix-blend-lighten"
              />
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
};

const RippleResumeButton = () => {
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const createRipple = useCallback((event: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const id = Date.now();

    setRipples((prev) => [...prev, { id, x, y }]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((ripple) => ripple.id !== id));
    }, 600);
  }, []);

  return (
    <Button asChild size="lg" variant="glass" className="relative overflow-hidden">
      <Link
        href={siteConfig.links.resume}
        target="_blank"
        rel="noopener noreferrer"
        onMouseDown={createRipple}
        className="relative flex items-center gap-2"
      >
        Download Resume
        <AnimatePresence>
          {ripples.map((ripple) => (
            <motion.span
              key={ripple.id}
              className="pointer-events-none absolute h-24 w-24 rounded-full bg-accent/30"
              initial={{ opacity: 0.6, scale: 0 }}
              animate={{ opacity: 0, scale: 2.4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              style={{ left: ripple.x - 48, top: ripple.y - 48 }}
            />
          ))}
        </AnimatePresence>
      </Link>
    </Button>
  );
};
