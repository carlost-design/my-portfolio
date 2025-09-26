"use client";

import { motion, Variants } from "framer-motion";
import { ReactNode } from "react";
import { useScrollAnimation, ScrollAnimationOptions } from "@/hooks/use-scroll-animation";

export type AnimationVariant =
  | "fadeUp"
  | "fadeDown"
  | "fadeLeft"
  | "fadeRight"
  | "fadeIn"
  | "scaleIn"
  | "slideUp"
  | "slideDown";

interface ScrollRevealProps extends ScrollAnimationOptions {
  children: ReactNode;
  variant?: AnimationVariant;
  duration?: number;
  className?: string;
  as?: keyof typeof motion;
}

const animationVariants: Record<AnimationVariant, Variants> = {
  fadeUp: {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 },
  },
  fadeDown: {
    hidden: { opacity: 0, y: -60 },
    visible: { opacity: 1, y: 0 },
  },
  fadeLeft: {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0 },
  },
  fadeRight: {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0 },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  },
  slideUp: {
    hidden: { y: 100 },
    visible: { y: 0 },
  },
  slideDown: {
    hidden: { y: -100 },
    visible: { y: 0 },
  },
};

export function ScrollReveal({
  children,
  variant = "fadeUp",
  duration = 0.6,
  className,
  as = "div",
  ...scrollOptions
}: ScrollRevealProps) {
  const { ref, isInView, delay } = useScrollAnimation(scrollOptions);
  const MotionComponent = motion[as] as any;

  return (
    <MotionComponent
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={animationVariants[variant]}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.25, 0, 1],
      }}
      className={className}
    >
      {children}
    </MotionComponent>
  );
}