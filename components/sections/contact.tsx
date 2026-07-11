"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, Mail, Phone, MapPin, Github, Linkedin, Loader2, CheckCircle2 } from "lucide-react";
import { SiKaggle } from "react-icons/si";
import { QRCodeSVG } from "qrcode.react";
import { Reveal } from "@/components/effects/reveal";
import { Input, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { personal } from "@/data/personal";
import type { ContactFormValues } from "@/types";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email address"),
  subject: z.string().min(2, "Subject is too short"),
  message: z.string().min(10, "Message should be at least 10 characters"),
});

export function Contact() {
  const [status, setStatus] = React.useState<"idle" | "sending" | "sent">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) });

  async function onSubmit(values: ContactFormValues) {
    setStatus("sending");
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
    } finally {
      setStatus("sent");
      reset();
      setTimeout(() => setStatus("idle"), 3000);
    }
  }

  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-violet-400/80">
            Contact
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Let&apos;s build something intelligent together
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.3fr]">
          <Reveal delay={0.1} className="flex flex-col gap-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <ul className="space-y-4 text-sm">
                <li className="flex items-center gap-3 text-foreground/70">
                  <Mail size={16} className="text-violet-400" /> {personal.email}
                </li>
                <li className="flex items-center gap-3 text-foreground/70">
                  <Phone size={16} className="text-violet-400" /> {personal.phone}
                </li>
                <li className="flex items-center gap-3 text-foreground/70">
                  <MapPin size={16} className="text-violet-400" /> {personal.location}
                </li>
              </ul>

              <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-6">
                <a href={personal.github} target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-foreground/60 hover:text-foreground">
                  <Github size={16} />
                </a>
                <a href={personal.linkedin} target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-foreground/60 hover:text-foreground">
                  <Linkedin size={16} />
                </a>
                <a href={personal.kaggle} target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-foreground/60 hover:text-foreground">
                  <SiKaggle size={16} />
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="rounded-lg bg-white p-2">
                <QRCodeSVG value={personal.linkedin} size={72} />
              </div>
              <p className="text-xs text-foreground/50">
                Scan to open my resume &amp; LinkedIn profile on your phone.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="relative">
                  <Input {...register("name")} id="name" />
                  <label htmlFor="name" className="pointer-events-none absolute left-4 top-4 text-sm text-foreground/40 transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-violet-300 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs">
                    Name
                  </label>
                  {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name.message}</p>}
                </div>
                <div className="relative">
                  <Input {...register("email")} id="email" type="email" />
                  <label htmlFor="email" className="pointer-events-none absolute left-4 top-4 text-sm text-foreground/40 transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-violet-300 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs">
                    Email
                  </label>
                  {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>}
                </div>
              </div>

              <div className="relative mt-5">
                <Input {...register("subject")} id="subject" />
                <label htmlFor="subject" className="pointer-events-none absolute left-4 top-4 text-sm text-foreground/40 transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-violet-300 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs">
                  Subject
                </label>
                {errors.subject && <p className="mt-1 text-xs text-rose-400">{errors.subject.message}</p>}
              </div>

              <div className="relative mt-5">
                <Textarea {...register("message")} id="message" rows={5} />
                <label htmlFor="message" className="pointer-events-none absolute left-4 top-4 text-sm text-foreground/40 transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-violet-300 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs">
                  Message
                </label>
                {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message.message}</p>}
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={status !== "idle"}
                className="mt-6 w-full sm:w-auto"
              >
                {status === "sending" && <Loader2 size={16} className="animate-spin" />}
                {status === "sent" && <CheckCircle2 size={16} />}
                {status === "idle" && <Send size={16} />}
                {status === "sending" ? "Sending..." : status === "sent" ? "Message Sent" : "Send Message"}
              </Button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
