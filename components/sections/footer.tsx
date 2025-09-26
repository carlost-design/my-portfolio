import { navLinks, hero } from "@/lib/data/profile";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/70 bg-card/80 py-12 backdrop-blur">
      <div className="container flex flex-col gap-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-xl text-foreground">{hero.name}</p>
          <p className="text-xs text-muted-foreground">Full Stack Engineer & DevOps Catalyst</p>
        </div>
        <nav className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.2em]">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-muted-foreground transition hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {hero.name}. Crafted with Next.js, Tailwind, and Shadcn UI.
        </p>
      </div>
    </footer>
  );
}
