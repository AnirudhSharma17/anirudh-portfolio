"use client";

import * as React from "react";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Github,
  Linkedin,
  Mail,
  FileDown,
  Sparkles,
  Home,
  User,
  Wrench,
  Briefcase,
  FolderGit2,
  Trophy,
  MessageSquare,
} from "lucide-react";
import { navItems, personal } from "@/data/personal";

const iconMap: Record<string, React.ElementType> = {
  About: User,
  Skills: Wrench,
  Experience: Briefcase,
  Projects: FolderGit2,
  GitHub: Github,
  Achievements: Trophy,
  Contact: MessageSquare,
};

export function CommandPalette() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const { setTheme, theme } = useTheme();

  React.useEffect(() => {
    function down(e: KeyboardEvent) {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  function go(href: string) {
    setOpen(false);
    if (href.startsWith("#")) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(href);
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center bg-black/60 pt-[15vh] backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b12]/95 shadow-2xl"
      >
        <Command label="Command Menu">
          <div className="flex items-center gap-2 border-b border-white/10 px-4">
            <Sparkles size={16} className="text-violet-400" />
            <Command.Input
              autoFocus
              placeholder="Type a command or search..."
              className="w-full bg-transparent py-4 text-sm text-foreground outline-none placeholder:text-foreground/30"
            />
            <kbd className="rounded border border-white/10 px-1.5 py-0.5 text-[10px] text-foreground/40">
              esc
            </kbd>
          </div>
          <Command.List className="max-h-80 overflow-y-auto p-2">
            <Command.Empty className="p-4 text-center text-sm text-foreground/40">
              No results found.
            </Command.Empty>
            <Command.Group heading="Navigate" className="px-2 py-1 text-xs text-foreground/40">
              <Command.Item
                onSelect={() => go("#home")}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-foreground/80 aria-selected:bg-white/10 aria-selected:text-foreground"
              >
                <Home size={15} /> Home
              </Command.Item>
              {navItems.map((item) => {
                const Icon = iconMap[item.label] ?? Home;
                return (
                  <Command.Item
                    key={item.href}
                    onSelect={() => go(item.href)}
                    className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-foreground/80 aria-selected:bg-white/10 aria-selected:text-foreground"
                  >
                    <Icon size={15} /> {item.label}
                  </Command.Item>
                );
              })}
            </Command.Group>
            <Command.Group heading="Actions" className="px-2 py-1 text-xs text-foreground/40">
              <Command.Item
                onSelect={() => {
                  setTheme(theme === "dark" ? "light" : "dark");
                  setOpen(false);
                }}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-foreground/80 aria-selected:bg-white/10 aria-selected:text-foreground"
              >
                <Sparkles size={15} /> Toggle theme
              </Command.Item>
              <Command.Item
                onSelect={() => {
                  window.open(personal.resumeUrl, "_blank");
                  setOpen(false);
                }}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-foreground/80 aria-selected:bg-white/10 aria-selected:text-foreground"
              >
                <FileDown size={15} /> Download resume
              </Command.Item>
              <Command.Item
                onSelect={() => {
                  window.open(personal.github, "_blank");
                  setOpen(false);
                }}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-foreground/80 aria-selected:bg-white/10 aria-selected:text-foreground"
              >
                <Github size={15} /> Open GitHub
              </Command.Item>
              <Command.Item
                onSelect={() => {
                  window.open(personal.linkedin, "_blank");
                  setOpen(false);
                }}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-foreground/80 aria-selected:bg-white/10 aria-selected:text-foreground"
              >
                <Linkedin size={15} /> Open LinkedIn
              </Command.Item>
              <Command.Item
                onSelect={() => {
                  navigator.clipboard.writeText(personal.email);
                  setOpen(false);
                }}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-foreground/80 aria-selected:bg-white/10 aria-selected:text-foreground"
              >
                <Mail size={15} /> Copy email address
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
