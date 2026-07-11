"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X, Github, Linkedin, Command } from "lucide-react";
import { navItems, personal } from "@/data/personal";
import { useActiveSection } from "@/hooks/use-active-section";
import { ThemeToggle } from "@/components/effects/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const sectionIds = navItems.map((n) => n.href.replace("#", ""));
  const active = useActiveSection(sectionIds);

  React.useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 backdrop-blur-xl md:px-6">
        <Link href="#home" className="font-display text-sm font-semibold tracking-tight text-foreground">
          Anirudh<span className="text-violet-400">.</span>Sharma
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = active === item.href.replace("#", "");
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-3 py-1.5 text-sm transition-colors",
                  isActive ? "text-foreground" : "text-foreground/50 hover:text-foreground"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-white/10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1 md:flex">
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full text-foreground/60 hover:text-foreground"
            >
              <Github size={16} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full text-foreground/60 hover:text-foreground"
            >
              <Linkedin size={16} />
            </a>
            <ThemeToggle />
            <button
              onClick={() =>
                document.dispatchEvent(
                  new KeyboardEvent("keydown", { key: "k", ctrlKey: true })
                )
              }
              className="ml-1 flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-foreground/50 hover:text-foreground"
            >
              <Command size={12} /> K
            </button>
          </div>
          <Button
            size="sm"
            variant="secondary"
            className="hidden md:inline-flex"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Contact Me
          </Button>

          <button
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-foreground md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-4 mt-2 flex flex-col gap-1 rounded-2xl border border-white/10 bg-[#0b0b12]/95 p-4 backdrop-blur-xl md:hidden"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm text-foreground/70 hover:bg-white/5 hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <div className="mt-2 flex items-center gap-3 border-t border-white/10 pt-3">
            <a href={personal.github} target="_blank" rel="noreferrer" className="text-foreground/60">
              <Github size={18} />
            </a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" className="text-foreground/60">
              <Linkedin size={18} />
            </a>
            <ThemeToggle />
          </div>
        </motion.div>
      )}
    </header>
  );
}
