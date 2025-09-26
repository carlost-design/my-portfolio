import Link from "next/link";
import { ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { hero } from "@/lib/data/profile";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { StaggeredReveal } from "@/components/animations/staggered-reveal";
import { Typewriter } from "@/components/ui/typewriter";

const highlights = [
  {
    title: "A/B tested UI shipped",
    value: "35+",
    caption: "Metrobank Wealth OMS"
  },
  {
    title: "Deployments automated",
    value: "12",
    caption: "Through GitLab CI/CD"
  },
  {
    title: "Team velocity boost",
    value: "28%",
    caption: "Post pipeline rollout"
  }
];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative z-10 w-screen max-w-none overflow-hidden pt-24 pb-56 sm:pt-36 sm:pb-64"
    >
      <div className="container grid gap-16 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <StaggeredReveal
          stagger={0.2}
          className="flex flex-col gap-8"
        >
          <Badge variant="outline" className="w-fit border border-border/70 bg-transparent text-xs uppercase tracking-[0.35em] text-muted-foreground">
            <Sparkles className="mr-2 h-3 w-3" /> shipping dependable experiences
          </Badge>

          <div className="space-y-6">
            <h1 className="font-display text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl">
              <Typewriter
                text={hero.title}
                speed={100}
                startDelay={200}
                respectReducedMotion={false}
              />
            </h1>
            <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
              {hero.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button asChild size="lg">
              <Link href="#projects">
                View signature work <ArrowUpRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="text-foreground">
              <Link href="mailto:csoriano917@gmail.com">Book a discovery call</Link>
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card px-4 py-2">
              <MapPin className="h-4 w-4 text-primary" /> {hero.location}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card px-4 py-2">
              {hero.availability}
            </span>
          </div>
        </StaggeredReveal>
        <ScrollReveal
          variant="fadeLeft"
          delay={0.3}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-sm rounded-[2rem] border border-border/70 bg-card p-8 text-foreground shadow-xl shadow-black/5">
            <ScrollReveal
              variant="fadeDown"
              delay={0.6}
              className="absolute -top-12 right-6 hidden items-center rounded-full border border-border/60 bg-card px-4 py-2 text-sm font-medium text-muted-foreground shadow-md md:flex"
            >
              <span className="mr-2 h-2 w-2 rounded-full bg-emerald-400" /> Available for select opportunities
            </ScrollReveal>
            <StaggeredReveal
              delay={0.4}
              stagger={0.15}
              variant="scaleIn"
              className="flex flex-col items-center gap-5 text-center"
            >
              <Avatar className="h-24 w-24">
                <AvatarImage alt="Carlos Soriano" src="/portrait.svg" />
                <AvatarFallback>CS</AvatarFallback>
              </Avatar>

              <div className="space-y-1 text-center">
                <h2 className="font-display text-2xl text-foreground">{hero.name}</h2>
                <p className="mx-auto max-w-xs text-sm text-muted-foreground">
                  Full stack Engineer in finance-grade platforms
                </p>
              </div>

              <div className="mx-auto grid w-full max-w-lg grid-cols-1 gap-3 text-left text-xs text-muted-foreground lg:grid-cols-2">
                <div className="w-full rounded-2xl border border-border/60 bg-muted/30 px-5 py-4">
                  <p className="font-semibold text-foreground">Email</p>
                  <Link href="mailto:csoriano917@gmail.com" className="text-primary">
                    {hero.email}
                  </Link>
                </div>
                <div className="w-full rounded-2xl border border-border/60 bg-muted/30 px-5 py-4">
                  <p className="font-semibold text-foreground">Phone</p>
                  <Link href="tel:+639197368885" className="text-primary">
                    {hero.phone}
                  </Link>
                </div>
              </div>
            </StaggeredReveal>
          </div>
        </ScrollReveal>
      </div>
      {/* <div className="container mt-16 grid gap-6 rounded-3xl border border-border/60 bg-card/80 p-8 shadow-xl shadow-black/5 backdrop-blur md:grid-cols-3">
        {highlights.map((item) => (
          <div key={item.title} className="space-y-1 text-center md:text-left">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              {item.title}
            </p>
            <p className="font-display text-4xl text-foreground">{item.value}</p>
            <p className="text-sm text-muted-foreground">{item.caption}</p>
          </div>
        ))}
      </div> */}
    </section>
  );
}
