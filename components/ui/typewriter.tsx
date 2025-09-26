"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface TypewriterProps {
  text: string;
  speed?: number;
  startDelay?: number;
  className?: string;
  respectReducedMotion?: boolean;
}

export function Typewriter({
  text,
  speed = 40,
  startDelay = 0,
  className,
  respectReducedMotion = true
}: TypewriterProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (text.length === 0) {
      setDisplayedText("");
      setIsComplete(true);
      return;
    }

    let typeTimeout: ReturnType<typeof setTimeout> | undefined;
    let startTimeout: ReturnType<typeof setTimeout> | undefined;

    const prefersReducedMotion =
      respectReducedMotion &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setDisplayedText(text);
      setIsComplete(true);
      return () => undefined;
    }

    let index = 0;
    setDisplayedText("");
    setIsComplete(false);

    const typeNext = () => {
      setDisplayedText(text.slice(0, index + 1));
      index += 1;
      if (index < text.length) {
        typeTimeout = setTimeout(typeNext, speed);
      } else {
        setIsComplete(true);
      }
    };

    startTimeout = setTimeout(typeNext, startDelay);

    return () => {
      if (typeTimeout) {
        clearTimeout(typeTimeout);
      }
      if (startTimeout) {
        clearTimeout(startTimeout);
      }
    };
  }, [text, speed, startDelay, respectReducedMotion]);

  return (
    <span className={cn("inline-flex items-center", className)}>
      <span>{displayedText}</span>
      <span
        className={cn(
          "ml-1 h-6 w-0.5 shrink-0 rounded bg-primary transition-opacity",
          isComplete ? "opacity-0" : "opacity-100 animate-pulse"
        )}
        aria-hidden="true"
      />
    </span>
  );
}

