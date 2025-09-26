import { education, hero } from "@/lib/data/profile";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { StaggeredReveal } from "@/components/animations/staggered-reveal";

const principles = [
  {
    title: "Engineer for outcomes",
    description:
      "Kick off with the desired business and user result, then align architecture, delivery, and measurement around it."
  },
  {
    title: "Design for trust",
    description:
      "Blend interaction design with accessibility and security guardrails so every release feels polished and reliable."
  },
  {
    title: "Automate the boring parts",
    description:
      "Codify deployment pipelines, QA, and infra tasks to unlock more time for innovation and experimentation."
  }
];

export function AboutSection() {
  return (
    <section id="about" className="relative z-10 pt-16 pb-24 sm:pt-24 sm:pb-32">
      <div className="container grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-start">
        <ScrollReveal
          variant="fadeRight"
          className="space-y-8"
        >
          <Badge variant="outline" className="w-fit border border-border/70 bg-transparent text-xs uppercase tracking-[0.35em] text-muted-foreground">
            Story & Principles
          </Badge>
          <div className="space-y-6">
            <h2 className="font-display text-4xl text-foreground sm:text-5xl">
              From civic innovation to finance-grade systems
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              I help teams design, build, and scale web platforms that balance delightful experiences with operational rigor. Whether I&apos;m breaking down a product vision into reusable UI systems or codifying GitLab pipelines, I bring the same curiosity and structure. The result: teams move faster, and users get clarity, speed, and trust in every interaction.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              Recent wins include launching a modular wealth management interface for Metrobank and leading the rollout of automated deployments across lower environments. I also mentor teammates on front-end best practices, accessibility, and DevSecOps fundamentals.
            </p>
          </div>
          <StaggeredReveal
            stagger={0.15}
            variant="scaleIn"
            className="grid gap-5 md:grid-cols-3"
          >
            {principles.map((principle) => (
              <div
                key={principle.title}
                className="rounded-3xl border border-border/60 bg-card/80 p-6 text-sm text-muted-foreground shadow-md shadow-black/5"
              >
                <h3 className="font-semibold text-foreground">{principle.title}</h3>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  {principle.description}
                </p>
              </div>
            ))}
          </StaggeredReveal>
        </ScrollReveal>
        <ScrollReveal
          variant="fadeLeft"
          delay={0.2}
          className="space-y-6 rounded-[2rem] border border-border/70 bg-card p-10 shadow-xl shadow-black/5"
        >
          <ScrollReveal
            variant="fadeUp"
            delay={0.4}
            className="space-y-3"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Education
            </p>
            <h3 className="font-display text-2xl text-foreground">
              {education.degree}
            </h3>
            <p className="text-sm text-muted-foreground">{education.institution}</p>
            <p className="text-xs text-primary">{education.period}</p>
          </ScrollReveal>
          <StaggeredReveal
            delay={0.5}
            stagger={0.1}
            variant="fadeIn"
            className="space-y-2 text-sm text-muted-foreground"
            childClassName="flex items-center gap-3"
          >
            {education.honors.map((honor) => (
              <div key={honor}>
                <span className="h-1.5 w-1.5 rounded-full bg-primary/80" />
                <span>{honor}</span>
              </div>
            ))}
          </StaggeredReveal>
          <ScrollReveal
            variant="scaleIn"
            delay={0.7}
            className="rounded-3xl border border-border/70 bg-gradient-to-r from-primary/10 via-secondary/20 to-accent/20 p-6 text-sm text-muted-foreground shadow-md shadow-black/5"
          >
            <p className="font-semibold text-foreground">What&apos;s next</p>
            <p className="mt-2">
              {hero.availability}. I gravitate to teams shipping design-led experiences in fintech, e-commerce, or civic tech.
            </p>
          </ScrollReveal>
        </ScrollReveal>
      </div>
    </section>
  );
}
