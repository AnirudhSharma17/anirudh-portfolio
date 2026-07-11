import { Trophy, Medal, Rocket, Layers } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/effects/reveal";
import { achievements } from "@/data/timeline";

const iconMap = {
  "conference-paper": Trophy,
  "kaggle-rank": Medal,
  "ai-internship": Rocket,
  "ai-projects": Layers,
};

export function Achievements() {
  return (
    <section id="achievements" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-violet-400/80">
            Achievements
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Milestones along the way
          </h2>
        </Reveal>

        <Stagger className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item) => {
            const Icon = iconMap[item.id as keyof typeof iconMap] ?? Trophy;
            return (
              <StaggerItem
                key={item.id}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-transform hover:-translate-y-1"
              >
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-violet-500/10 blur-2xl transition-opacity group-hover:opacity-80" />
                <Icon size={22} className="relative text-violet-300" />
                <h3 className="relative mt-4 font-display text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="relative mt-2 text-sm text-foreground/50">{item.description}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
