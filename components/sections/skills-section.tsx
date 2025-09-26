import { skills } from "@/lib/data/profile";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { StaggeredReveal } from "@/components/animations/staggered-reveal";

export function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 py-24 sm:py-32">
      <div className="container space-y-10">
        <ScrollReveal
          variant="fadeUp"
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
              Tech toolkit
            </p>
            <h2 className="font-display text-4xl text-foreground sm:text-5xl">
              Expertise across the stack
            </h2>
          </div>
          <p className="max-w-xl text-sm text-muted-foreground">
            From component systems and API orchestration to CI/CD pipelines, here are the tools I lean on to deliver fast, secure releases.
          </p>
        </ScrollReveal>
        <StaggeredReveal
          stagger={0.15}
          variant="scaleIn"
          className="grid auto-rows-fr gap-6 md:grid-cols-2"
        >
          {skills.map((skillGroup) => (
            <div
              key={skillGroup.title}
              className="flex h-full flex-col gap-5 rounded-3xl border border-border/60 bg-card/85 p-8 shadow-lg shadow-black/5 transition-transform duration-300 hover:scale-105"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl text-foreground">
                  {skillGroup.title}
                </h3>
                <Badge variant="outline" className="border-border/70 text-muted-foreground">
                  {skillGroup.items.length} tools
                </Badge>
              </div>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border/60 bg-muted/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground transition-colors duration-200 hover:bg-primary/20 hover:text-primary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </StaggeredReveal>
      </div>
    </section>
  );
}
