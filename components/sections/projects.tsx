"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Github, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/effects/reveal";
import { TiltCard } from "@/components/effects/tilt-card";
import { Badge } from "@/components/ui/badge";
import { projects, projectCategories } from "@/data/projects";
import type { ProjectCategory } from "@/types";
import { cn } from "@/lib/utils";

export function Projects() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<ProjectCategory>("All");

  const filtered = projects.filter((project) => {
    const matchesCategory =
      category === "All" || project.categories.includes(category);
    const matchesQuery =
      project.title.toLowerCase().includes(query.toLowerCase()) ||
      project.tech.some((t) => t.toLowerCase().includes(query.toLowerCase()));
    return matchesCategory && matchesQuery;
  });

  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-violet-400/80">
            Projects
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Things I&apos;ve built end to end
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search
              size={15}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/30"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or tech..."
              className="w-full rounded-full border border-white/10 bg-white/[0.03] py-2.5 pl-10 pr-4 text-sm text-foreground outline-none placeholder:text-foreground/30 focus:border-violet-400/50"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs transition-colors",
                  category === cat
                    ? "border-violet-400/50 bg-violet-500/15 text-foreground"
                    : "border-white/10 bg-white/[0.02] text-foreground/50 hover:text-foreground/80"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard className="h-full">
                  <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d14]/90">
                    <div
                      className={cn(
                        "relative flex h-36 items-end overflow-hidden bg-gradient-to-br p-5",
                        project.gradient
                      )}
                    >
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.15),transparent_60%)]" />
                      <h3 className="relative font-display text-lg font-semibold text-white">
                        {project.title}
                      </h3>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-sm text-foreground/60">{project.description}</p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <Badge key={tech}>{tech}</Badge>
                        ))}
                      </div>

                      <div className="mt-6 flex items-center gap-4 border-t border-white/10 pt-4">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1.5 text-sm text-foreground/70 hover:text-foreground"
                          >
                            <Github size={15} /> Code
                          </a>
                        )}
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1.5 text-sm text-foreground/70 hover:text-foreground"
                          >
                            <ExternalLink size={15} /> Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="mt-16 text-center text-sm text-foreground/40">
            No projects match that search.
          </p>
        )}
      </div>
    </section>
  );
}
