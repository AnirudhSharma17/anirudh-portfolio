"use client";

import * as React from "react";
import Image from "next/image";
import { Reveal } from "@/components/effects/reveal";
import { Github } from "lucide-react";
import { personal } from "@/data/personal";

const GH_USERNAME = "AnirudhSharma17";

export function GithubSection() {
  const [loaded, setLoaded] = React.useState({
    stats: false,
    langs: false,
    streak: false,
  });

  return (
    <section id="github" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-violet-400/80">
            GitHub
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Open-source activity
            </h2>
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-sm text-foreground/60 hover:text-foreground"
            >
              <Github size={15} /> @{GH_USERNAME}
            </a>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal delay={0.05} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            {!loaded.stats && (
              <div className="h-[195px] w-full animate-pulse rounded-xl bg-white/5" />
            )}
            <Image
              src={`https://github-readme-stats.vercel.app/api?username=${GH_USERNAME}&show_icons=true&theme=midnight-purple&hide_border=true&bg_color=00000000`}
              alt="GitHub stats"
              width={495}
              height={195}
              unoptimized
              className={loaded.stats ? "w-full" : "hidden"}
              onLoad={() => setLoaded((s) => ({ ...s, stats: true }))}
            />
          </Reveal>

          <Reveal delay={0.1} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            {!loaded.langs && (
              <div className="h-[195px] w-full animate-pulse rounded-xl bg-white/5" />
            )}
            <Image
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${GH_USERNAME}&layout=compact&theme=midnight-purple&hide_border=true&bg_color=00000000`}
              alt="Top languages"
              width={495}
              height={195}
              unoptimized
              className={loaded.langs ? "w-full" : "hidden"}
              onLoad={() => setLoaded((s) => ({ ...s, langs: true }))}
            />
          </Reveal>

          <Reveal delay={0.15} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4 lg:col-span-2">
            {!loaded.streak && (
              <div className="h-[195px] w-full animate-pulse rounded-xl bg-white/5" />
            )}
            <Image
              src={`https://streak-stats.demolab.com?user=${GH_USERNAME}&theme=midnight-purple&hide_border=true&background=00000000`}
              alt="GitHub streak stats"
              width={800}
              height={195}
              unoptimized
              className={loaded.streak ? "mx-auto" : "hidden"}
              onLoad={() => setLoaded((s) => ({ ...s, streak: true }))}
            />
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <p className="mb-4 text-sm text-foreground/60">Contribution graph</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://ghchart.rshah.org/8b5cf6/${GH_USERNAME}`}
            alt="GitHub contribution graph"
            className="w-full min-w-[600px]"
          />
        </Reveal>
      </div>
    </section>
  );
}
