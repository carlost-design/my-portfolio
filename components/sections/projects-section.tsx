import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data/profile";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { StaggeredReveal } from "@/components/animations/staggered-reveal";

export function ProjectsSection() {
  return (
    <section id="projects" className="relative z-10 py-24 sm:py-32">
      <div className="container space-y-12">
        <ScrollReveal
          variant="fadeUp"
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
              Selected work
            </p>
            <h2 className="font-display text-4xl text-foreground sm:text-5xl">
              Products that move metrics
            </h2>
          </div>
          <p className="max-w-xl text-sm text-muted-foreground">
            A mix of fintech, civic tech, and AI-powered tools that highlight
            product strategy, engineering rigor, and an obsession with craft.
          </p>
        </ScrollReveal>
        <StaggeredReveal
          stagger={0.2}
          variant="scaleIn"
          className="grid gap-8 lg:grid-cols-2"
        >
          {projects.map((project) => (
            <Card
              key={project.name}
              className="group grid h-full gap-6 border border-border/60 bg-card/85 p-8 transition-transform duration-300 hover:scale-[1.02]"
            >
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="border-border/70 text-muted-foreground">
                  {project.stack[0]}
                </Badge>
                <a
                  href={project.links?.[0]?.href ?? "#"}
                  className="inline-flex items-center gap-2 rounded-full border border-border/70 px-4 py-2 text-xs font-semibold text-muted-foreground transition hover:border-primary/60 hover:text-primary"
                >
                  {project.links?.[0]?.label ?? "Learn more"}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <div className="space-y-3">
                <CardTitle className="text-3xl">{project.name}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </div>
              <div className="space-y-3 text-sm text-muted-foreground">
                {project.results.map((result) => (
                  <div key={result} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary/80" />
                    <span>{result}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {project.stack.slice(1).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border/60 bg-muted/20 px-3 py-1 text-xs uppercase tracking-wide text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </StaggeredReveal>
      </div>
    </section>
  );
}
