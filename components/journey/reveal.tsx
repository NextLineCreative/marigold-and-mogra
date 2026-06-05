"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
};

/** A gentle fade-and-rise as content enters view. Static under reduced motion. */
export function Reveal({ children, delay = 0, y = 26, transition, ...props }: RevealProps) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: prefersReduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: prefersReduced ? 0 : 0.75, delay: prefersReduced ? 0 : delay, ease: [0.22, 1, 0.36, 1], ...transition }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
