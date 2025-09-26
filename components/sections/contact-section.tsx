"use client";

import { hero } from "@/lib/data/profile";
import { Button } from "@/components/ui/button";
import { useContactDialog } from "@/components/providers/contact-dialog-provider";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { StaggeredReveal } from "@/components/animations/staggered-reveal";

const contactChannels = [
  {
    label: "Email",
    value: hero.email,
    href: `mailto:${hero.email}`
  },
  {
    label: "Phone",
    value: hero.phone,
    href: "tel:+639197368885"
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/carlos-soriano",
    href: "https://www.linkedin.com/in/cj09/"
  }
];

export function ContactSection() {
  const { openDialog } = useContactDialog();

  return (
    <section id="contact" className="relative z-10 py-24 sm:py-32">
      <ScrollReveal
        variant="scaleIn"
        className="container space-y-8 rounded-[3rem] border border-border/70 bg-card/90 p-12 text-center shadow-2xl shadow-black/10 backdrop-blur"
      >
        <ScrollReveal variant="fadeUp" delay={0.1}>
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
            Let&apos;s collaborate
          </p>
        </ScrollReveal>
        <ScrollReveal variant="fadeUp" delay={0.2}>
          <h2 className="font-display text-4xl text-foreground sm:text-5xl">
            Ready to elevate your next launch?
          </h2>
        </ScrollReveal>
        <ScrollReveal variant="fadeUp" delay={0.3}>
          <p className="mx-auto max-w-2xl text-sm text-muted-foreground">
            Whether you need a polished UI system, automated release pipelines, or a partner who can bridge product, design, and engineering, I&apos;m ready to help.
          </p>
        </ScrollReveal>
        <ScrollReveal variant="fadeUp" delay={0.4}>
          <div className="flex flex-wrap justify-center gap-3">
            <Button size="lg" onClick={openDialog}>
              Start a conversation
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a
                href="/Carlos-Soriano-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Review resume
              </a>
            </Button>
          </div>
        </ScrollReveal>
        <StaggeredReveal
          delay={0.5}
          stagger={0.1}
          variant="scaleIn"
          className="grid gap-4 pt-6 text-sm text-muted-foreground md:grid-cols-3"
        >
          {contactChannels.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              className="group flex h-full flex-col items-center justify-center gap-3 rounded-3xl border border-border/60 bg-muted/30 p-6 text-center transition-all duration-300 hover:border-primary/50 hover:bg-muted/50 hover:scale-[1.03]"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                {channel.label}
              </p>
              <p className="font-semibold text-foreground group-hover:text-primary">
                {channel.value}
              </p>
            </a>
          ))}
        </StaggeredReveal>
      </ScrollReveal>
    </section>
  );
}
