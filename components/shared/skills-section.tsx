"use client";

import { motion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { skillCategories } from "@/data/skills";
import { cn } from "@/lib/utils";

export const SkillsSection = () => {
  return (
    <section id="skills" className="relative py-24 sm:py-28 lg:py-32">
      <div className="container space-y-12">
        <div className="space-y-4 text-center">
          <Badge variant="outline" className="border-brand-amber/40 text-brand-amber">
            Skills
          </Badge>
          <h2 className="text-balance text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            A Material You-inspired toolkit across the stack
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-base text-foreground/70">
            Adaptive chips pulse through each discipline — frontend craft, AI pipelines, cloud infrastructure, and the
            tools used to ship reliable software.
          </p>
        </div>

        <div className="space-y-6">
          {skillCategories.map((category, index) => (
            <div key={category.title} className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-sm font-semibold uppercase tracking-[0.32em] text-foreground/60">
                  {category.title}
                </h3>
                <span className="text-xs text-foreground/40">scrolling</span>
              </div>
              <div className="relative overflow-hidden rounded-[24px] border border-border/50 bg-card/70 p-4">
                <SkillMarquee items={category.items} direction={index % 2 === 0 ? "left" : "right"} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

type SkillMarqueeProps = {
  items: string[];
  direction: "left" | "right";
};

const SkillMarquee = ({ items, direction }: SkillMarqueeProps) => {
  const duplicatedItems = [...items, ...items];

  return (
    <div className="relative flex overflow-x-hidden">
      <motion.div
        className="flex min-w-[200%] items-center gap-3"
        animate={{
          x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
      >
        {duplicatedItems.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-foreground/75 shadow-soft backdrop-blur",
            )}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
};
