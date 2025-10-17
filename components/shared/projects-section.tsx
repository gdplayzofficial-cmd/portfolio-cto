"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { projects, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-24 sm:py-28 lg:py-32">
      <div className="container space-y-12">
        <div className="space-y-4 text-center">
          <Badge variant="outline" className="border-secondary/40 text-secondary">
            Projects
          </Badge>
          <h2 className="text-balance text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            Selected work across AI and product engineering
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-base text-foreground/70">
            Each card captures a blend of Android-native aesthetics with production-ready engineering. Hover to see
            the cards lift, then tap for the deep dive.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.button
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group block text-left focus:outline-none"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <Card
                className={cn(
                  "relative min-h-[240px] overflow-hidden border-border/50 bg-card/80 transition-all",
                  "group-hover:border-accent/60 group-hover:shadow-[0_18px_48px_-20px_rgba(108,92,231,0.65)] group-focus-visible:border-accent/60",
                )}
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-violeta/50 via-brand-teal/40 to-brand-amber/50 opacity-0 transition group-hover:opacity-100" />
                <CardHeader className="space-y-4">
                  <Badge variant="ghost" className="w-fit border border-white/10 bg-white/5 text-xs text-foreground/70">
                    {project.headline}
                  </Badge>
                  <CardTitle className="text-xl font-semibold leading-tight text-foreground">
                    {project.name}
                  </CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2 pt-2">
                  {project.tech.map((item) => (
                    <Badge key={item} variant="outline" className="border-white/10 bg-white/5 text-xs text-foreground/60">
                      {item}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </motion.button>
          ))}
        </div>
      </div>

      <Dialog open={Boolean(selectedProject)} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent>
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedProject.name}</DialogTitle>
                <DialogDescription>{selectedProject.headline}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <p className="text-base text-foreground/75">{selectedProject.description}</p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((item) => (
                    <Badge key={item} variant="secondary" className="bg-accent/15 text-foreground">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
              <DialogFooter className="pt-4">
                {selectedProject.links.github && (
                  <Button asChild variant="outline">
                    <a href={selectedProject.links.github} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      GitHub
                    </a>
                  </Button>
                )}
                {selectedProject.links.demo && (
                  <Button asChild>
                    <a href={selectedProject.links.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Live demo
                    </a>
                  </Button>
                )}
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
