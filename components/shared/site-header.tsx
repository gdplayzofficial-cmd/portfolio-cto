"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Menu, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useScrollSpy } from "@/hooks/use-scrollspy";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;

export const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const sectionIds = useMemo(() => navLinks.map((link) => link.href.replace("#", "")), []);
  const activeId = useScrollSpy(sectionIds);

  return (
    <header className="sticky top-4 z-50 mx-auto w-full max-w-5xl rounded-full border border-border/60 bg-card/70 px-4 py-3 shadow-soft backdrop-blur-xl">
      <nav className="flex items-center justify-between gap-4">
        <Link href="#home" className="flex items-center gap-2" prefetch={false}>
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-accent/25 text-accent">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="text-sm font-semibold tracking-[0.12em] text-foreground/80">
            GANESH.D
          </span>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <motion.div key={link.href} whileHover={{ y: -2 }}>
              <Link
                href={link.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium text-foreground/70 transition hover:text-foreground",
                  activeId && link.href.includes(activeId) && "bg-foreground/10 text-foreground",
                )}
                prefetch={false}
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open navigation</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="top" className="h-auto w-full md:max-w-md">
              <SheetHeader>
                <SheetTitle className="text-left text-base font-semibold text-foreground">
                  Navigate
                </SheetTitle>
              </SheetHeader>
              <div className="mt-4 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      prefetch={false}
                      onClick={() => setOpen(false)}
                      className="rounded-2xl px-4 py-3 text-base font-medium text-foreground/80 transition hover:bg-foreground/5 hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
};
