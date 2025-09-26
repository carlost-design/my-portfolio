import { experiences } from "@/lib/data/profile";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { StaggeredReveal } from "@/components/animations/staggered-reveal";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 py-24 sm:py-32">
      <div className="container">
        <ScrollReveal
          variant="fadeUp"
          className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
              Career highlights
            </p>
            <h2 className="font-display text-4xl text-foreground sm:text-5xl">
              Experience engineered for impact
            </h2>
          </div>
          <p className="max-w-xl text-sm text-muted-foreground">
            Shipping resilient platforms in regulated industries while keeping teams
            aligned from discovery to release.
          </p>
        </ScrollReveal>
        <div className="relative">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-primary/0 via-primary/40 to-transparent md:block" />
          <StaggeredReveal
            stagger={0.2}
            variant="fadeUp"
            className="space-y-8"
          >
            {experiences.map((experience) => (
              <Card
                key={experience.company}
                className="relative border border-border/60 bg-card/85 p-8 md:ml-16"
              >
                <div className="md:absolute md:-left-16 md:top-10 md:flex md:h-12 md:w-12 md:items-center md:justify-center">
                  <span className="hidden h-3 w-3 rounded-full bg-primary shadow-[0_0_0_6px_rgba(98,100,255,0.15)] md:block" />
                </div>
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="space-y-2">
                    <CardTitle className="text-2xl">
                      {experience.role} · {experience.company}
                    </CardTitle>
                    <CardDescription className="text-primary">
                      {experience.period}
                    </CardDescription>
                  </div>
                  <div className="grid gap-3 text-sm text-muted-foreground md:max-w-xl">
                    {experience.achievements.map((achievement) => (
                      <div
                        key={achievement}
                        className="flex items-start gap-3 rounded-2xl border border-border/50 bg-muted/30 p-4"
                      >
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary/80" />
                        <span>{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </StaggeredReveal>
        </div>
      </div>
    </section>
  );
}
