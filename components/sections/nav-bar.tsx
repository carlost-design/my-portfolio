"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { navLinks, hero } from "@/lib/data/profile";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { useContactDialog } from "@/components/providers/contact-dialog-provider";

export function NavigationBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { openDialog } = useContactDialog();

  useEffect(() => {
    const handler = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handler();
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header className="sticky top-6 z-50 flex justify-center px-4 sm:px-6">
      <nav
        className={cn(
          "glass-card flex w-full max-w-[1200px] items-center justify-between rounded-full px-5 py-3 sm:px-6",
          isScrolled
            ? "shadow-xl shadow-black/10 backdrop-blur-xl"
            : "backdrop-blur-xl"
        )}
      >
        <Link
          href="#hero"
          className="font-display text-base font-semibold text-foreground transition hover:text-primary"
        >
          {hero.name}
        </Link>
        <div className="hidden items-center gap-1 text-sm font-medium text-muted-foreground md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 transition hover:bg-muted/60 hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <Button size="sm" onClick={openDialog}>
              Let&apos;s work together
            </Button>
          </div>
          <ThemeToggle />
          <Button
            size="sm"
            variant="secondary"
            className="md:hidden"
            onClick={openDialog}
          >
            Let&apos;s talk
          </Button>
        </div>
      </nav>
    </header>
  );
}
