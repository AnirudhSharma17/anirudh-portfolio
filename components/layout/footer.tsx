"use client";

import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { SiKaggle } from "react-icons/si";
import { personal } from "@/data/personal";

const techStack = [
  "Next.js",
  "React",
  "Tailwind CSS",
  "TypeScript",
  "Framer Motion",
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-black/40 pt-16">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-violet-500/60 to-transparent" />
      <div className="mx-auto max-w-6xl px-6 pb-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="font-display text-xl font-semibold text-foreground">
              Anirudh Sharma
            </p>
            <p className="mt-2 max-w-sm text-sm text-foreground/50">
              {personal.title}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-foreground/60 transition-colors hover:border-violet-400/50 hover:text-foreground"
            >
              <Github size={16} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-foreground/60 transition-colors hover:border-violet-400/50 hover:text-foreground"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={personal.kaggle}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-foreground/60 transition-colors hover:border-violet-400/50 hover:text-foreground"
            >
              <SiKaggle size={16} />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-foreground/60 transition-colors hover:border-violet-400/50 hover:text-foreground"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-foreground/40 md:flex-row md:items-center">
          <p>
            © 2026 Anirudh Sharma. Built using{" "}
            {techStack.map((t, i) => (
              <span key={t}>
                <span className="text-foreground/60">{t}</span>
                {i < techStack.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-foreground/60 hover:text-foreground"
          >
            <ArrowUp size={12} /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
