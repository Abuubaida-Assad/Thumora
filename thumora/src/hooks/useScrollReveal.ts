import { useInView } from "react-intersection-observer";
import type { Variants } from "framer-motion";

type AnimationType = "fadeUp" | "fadeLeft" | "fadeRight" | "scale";

const variants: Record<AnimationType, Variants> = {
  fadeUp: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  },
  fadeLeft: {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  },
  fadeRight: {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
  },
};

export function useScrollReveal(type: AnimationType = "fadeUp", threshold = 0.15) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold,
  });

  return {
    ref,
    initial: "hidden",
    animate: inView ? "visible" : "hidden",
    variants: variants[type],
  };
}
