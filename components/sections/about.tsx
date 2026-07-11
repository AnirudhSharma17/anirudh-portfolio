import { GraduationCap } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/effects/reveal";
import { AnimatedCounter } from "@/components/effects/animated-counter";
import { stats } from "@/data/skills";

const interests = [
  "Machine Learning",
  "Data Analytics",
  "Predictive Modeling",
  "Deep Learning",
  "NLP",
  "LLMs",
  "RAG",
  "LangChain",
  "LangGraph",
  "Business Intelligence",
  "Data Visualization",
  "MLOps",
  "Software Development",
];

export function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-violet-400/80">
            About
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Turning data into decisions, and models into products.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr]">
          <Reveal delay={0.1}>
            <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <GraduationCap className="mt-0.5 shrink-0 text-violet-400" size={20} />
              <p className="text-sm text-foreground/70">
                Currently pursuing an{" "}
                <span className="text-foreground">MSc in Data Science at VIT Amaravati</span>,
                building on a mathematics foundation from the University of Rajasthan.
              </p>
            </div>

            <p className="mt-6 text-base leading-relaxed text-foreground/60">
              I&apos;m an ML engineer and data scientist who enjoys the full arc of a
              project &mdash; from cleaning messy data and running exploratory
              analysis, to training and evaluating models, to shipping them as
              production systems people actually use. Lately that means Generative
              AI: retrieval-augmented pipelines, agentic workflows, and LLM
              applications built with LangChain and LangGraph.
            </p>
            <p className="mt-4 text-base leading-relaxed text-foreground/60">
              I care about the business outcome as much as the model metric &mdash;
              turning raw data into insight, and insight into deployed,
              production-ready AI systems with proper MLOps around them.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 text-xs text-foreground/60"
                >
                  {interest}
                </span>
              ))}
            </div>
          </Reveal>

          <Stagger className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <StaggerItem
                key={stat.id}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-white/[0.01] p-6"
              >
                <div className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix ?? ""} />
                </div>
                <p className="mt-2 text-sm text-foreground/50">{stat.label}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
