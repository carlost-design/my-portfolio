import { testimonials } from "@/lib/data/profile";
import { Quote } from "lucide-react";
import { Card } from "@/components/ui/card";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative z-10 py-24 sm:py-32">
      <div className="container space-y-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
              Partner feedback
            </p>
            <h2 className="font-display text-4xl text-foreground sm:text-5xl">
              Trusted by teams shipping at pace
            </h2>
          </div>
          <p className="max-w-xl text-sm text-muted-foreground">
            Highlights from retrospectives and project closes that showcase how I partner with product, design, and infra teams.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.quote}
              className="relative h-full border border-border/60 bg-card/85 p-8 text-left shadow-lg shadow-black/5"
            >
              <Quote className="mb-6 h-10 w-10 text-primary/70" />
              <p className="text-lg leading-relaxed text-foreground/90">
                “{testimonial.quote}”
              </p>
              <p className="mt-6 text-sm font-semibold text-muted-foreground">
                {testimonial.attribution}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
