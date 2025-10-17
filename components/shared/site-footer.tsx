"use client";

import Link from "next/link";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { Home, Info, PanelRightOpen, Sparkles, UserRound } from "lucide-react";

import { useScrollSpy } from "@/hooks/use-scrollspy";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "#home", label: "Home", icon: Home },
  { href: "#about", label: "About", icon: Info },
  { href: "#projects", label: "Projects", icon: PanelRightOpen },
  { href: "#skills", label: "Skills", icon: Sparkles },
  { href: "#contact", label: "Contact", icon: UserRound },
] as const;

export const SiteFooter = () => {
  const sectionIds = useMemo(() => navItems.map((item) => item.href.replace("#", "")), []);
  const activeId = useScrollSpy(sectionIds);

  return (
    <footer className="relative mt-16 border-t border-border/60 bg-card/40 pb-24 pt-12">
      <div className="container flex flex-col items-center gap-4 text-center">
        <p className="text-sm text-foreground/60">
          Built with <span aria-hidden className="text-emerald-400">💚</span> using Next.js + TailwindCSS + Framer Motion
        </p>
        <p className="text-xs text-foreground/40">© {new Date().getFullYear()} Ganesh Deshmukh. All rights reserved.</p>
      </div>
      <nav className="fixed inset-x-0 bottom-6 z-50 mx-auto flex w-full max-w-md justify-center px-4 lg:hidden">
        <div className="flex w-full items-center justify-between gap-2 rounded-full border border-border/60 bg-card/90 p-2 shadow-soft backdrop-blur-xl">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeId && item.href.includes(activeId);
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                className={cn(
                  "group relative flex flex-1 items-center justify-center rounded-full px-3 py-2 text-xs font-medium text-foreground/60 transition",
                  isActive && "text-foreground",
                )}
              >
                <Icon className="h-4 w-4" />
                <span className="sr-only">{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="active-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-accent/20"
                    transition={{ type: "spring", stiffness: 260, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </footer>
  );
};
