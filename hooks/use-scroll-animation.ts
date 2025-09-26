import { useInView } from "framer-motion";
import { useRef } from "react";

type MarginValue = `${number}${"px" | "%"}`;
type RootMargin =
  | MarginValue
  | `${MarginValue} ${MarginValue}`
  | `${MarginValue} ${MarginValue} ${MarginValue}`
  | `${MarginValue} ${MarginValue} ${MarginValue} ${MarginValue}`;

export interface ScrollAnimationOptions {
  threshold?: "some" | "all" | number;
  rootMargin?: RootMargin;
  once?: boolean;
  delay?: number;
}

export const useScrollAnimation = (options: ScrollAnimationOptions = {}) => {
  const ref = useRef(null);
  const {
    threshold = 0.1,
    rootMargin = "0px 0px -100px 0px",
    once = true,
    delay = 0,
  } = options;

  const isInView = useInView(ref, {
    amount: threshold,
    margin: rootMargin,
    once,
  });

  return {
    ref,
    isInView,
    delay,
  };
};

export const useStaggeredScrollAnimation = (
  itemCount: number,
  options: ScrollAnimationOptions = {}
) => {
  const ref = useRef(null);
  const {
    threshold = 0.1,
    rootMargin = "0px 0px -100px 0px",
    once = true,
    delay = 0,
  } = options;

  const isInView = useInView(ref, {
    amount: threshold,
    margin: rootMargin,
    once,
  });

  const getItemDelay = (index: number, baseDelay = 0.1) => {
    return delay + (index * baseDelay);
  };

  return {
    ref,
    isInView,
    getItemDelay,
  };
};