"use client";

import { motion, Variants } from "framer-motion";
import { ReactNode } from "react";
import { useStaggeredScrollAnimation, ScrollAnimationOptions } from "@/hooks/use-scroll-animation";

interface StaggeredRevealProps extends ScrollAnimationOptions {
  children: ReactNode[];
  variant?: "fadeUp" | "fadeIn" | "scaleIn";
  duration?: number;
  stagger?: number;
  className?: string;
  childClassName?: string;
}

const staggerVariants: Record<string, Variants> = {
  container: {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  },
  fadeUp: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 },
  },
};

export function StaggeredReveal({
  children,
  variant = "fadeUp",
  duration = 0.6,
  stagger = 0.1,
  className,
  childClassName,
  ...scrollOptions
}: StaggeredRevealProps) {
  const { ref, isInView } = useStaggeredScrollAnimation(children.length, scrollOptions);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        ...staggerVariants.container,
        visible: {
          ...staggerVariants.container.visible,
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children.map((child, index) => (
        <motion.div
          key={index}
          variants={staggerVariants[variant]}
          transition={{
            duration,
            ease: [0.25, 0.25, 0, 1],
          }}
          className={childClassName}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}