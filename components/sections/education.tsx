import { GraduationCap } from "lucide-react";
import { Reveal } from "@/components/effects/reveal";
import { education } from "@/data/timeline";

export function Education() {
  return (
    <section id="education" className="relative py-28">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-violet-400/80">
            Education
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Academic foundation
          </h2>
        </Reveal>

        <div className="relative mt-14 ml-3 border-l border-white/10 pl-8">
          {education.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.1} className="relative mb-12 last:mb-0">
              <span className="absolute -left-[41px] flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0d0d14] text-violet-400">
                <GraduationCap size={15} />
              </span>
              <p className="font-mono text-xs text-foreground/40">{item.period}</p>
              <h3 className="mt-1 font-display text-xl font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-foreground/60">{item.subtitle}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
