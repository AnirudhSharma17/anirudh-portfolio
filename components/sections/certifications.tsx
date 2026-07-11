import { Award } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/effects/reveal";
import { certifications } from "@/data/timeline";

export function Certifications() {
  return (
    <section id="certifications" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-violet-400/80">
            Certifications
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Continued learning
          </h2>
        </Reveal>

        <Stagger className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {certifications.map((cert) => (
            <StaggerItem
              key={cert.id}
              className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-violet-400/30"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-violet-300">
                <Award size={20} />
              </span>
              <div>
                <h3 className="font-display text-base font-semibold text-foreground">
                  {cert.title}
                </h3>
                <p className="text-sm text-foreground/50">
                  {cert.issuer} &middot; {cert.year}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
