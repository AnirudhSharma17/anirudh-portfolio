"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/effects/magnetic-button";
import { AuroraBackground } from "@/components/effects/aurora-background";
import { ParticlesBackground } from "@/components/effects/particles-background";
import { ResumeModal } from "@/components/resume-modal";
import { personal } from "@/data/personal";
import { useTypingAnimation } from "@/hooks/use-typing-animation";

export function Hero() {
  const typed = useTypingAnimation(personal.roles);
  const [resumeOpen, setResumeOpen] = React.useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28"
    >
      <AuroraBackground />
      <ParticlesBackground />

      <div className="relative mx-auto max-w-6xl px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-xs text-foreground/60"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Open to AI/ML opportunities · {personal.location}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
        >
          Hi, I&apos;m
          <br />
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
            {personal.name}
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-5 h-8 font-mono text-lg text-foreground/70 sm:text-xl"
        >
          <span className="text-foreground/40">{"> "}</span>
          {typed}
          <span className="ml-0.5 inline-block h-5 w-[2px] translate-y-0.5 animate-pulse bg-violet-400" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 max-w-2xl text-base text-foreground/60 sm:text-lg"
        >
          {personal.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Magnetic>
            <Button
              size="lg"
              onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              View Projects <ArrowRight size={16} />
            </Button>
          </Magnetic>
          <Magnetic>
            <Button size="lg" variant="secondary" onClick={() => setResumeOpen(true)}>
              <Download size={16} /> Download Resume
            </Button>
          </Magnetic>
          <Magnetic>
            <Button
              size="lg"
              variant="ghost"
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Mail size={16} /> Contact Me
            </Button>
          </Magnetic>
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          onClick={() => setResumeOpen(true)}
          className="mt-6 flex items-center gap-2 text-xs text-foreground/40 hover:text-foreground/70"
        >
          <FileText size={13} /> Preview resume &amp; QR code
        </motion.button>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
