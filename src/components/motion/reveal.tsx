"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export function Reveal({
  children,
  delay = 0,
  className,
  eager,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Above-the-fold content: render visible from SSR, no animation. */
  eager?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  if (eager) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
