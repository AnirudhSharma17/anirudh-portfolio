import { Briefcase, ExternalLink, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/effects/reveal";
import { experience } from "@/data/timeline";

export function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-violet-400/80">
            Experience
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Where I&apos;ve applied AI in the real world
          </h2>
        </Reveal>

        <div className="mt-12 space-y-6">
          {experience.map((job, i) => (
            <Reveal key={job.id} delay={i * 0.1}>
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />
                <div className="relative flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-violet-400">
                      <Briefcase size={18} />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-foreground">
                        {job.role}
                      </h3>
                      <p className="text-sm text-foreground/60">{job.company}</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-foreground/50">
                    {job.period}
                  </span>
                </div>

                <ul className="relative mt-6 space-y-2.5">
                  {job.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-foreground/60">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-400/70" />
                      {point}
                    </li>
                  ))}
                </ul>

                {job.certificateUrl && (
                  <a
                    href={job.certificateUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="relative mt-6 inline-flex items-center gap-1.5 text-sm text-violet-300 hover:text-violet-200"
                  >
                    View certificate <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
