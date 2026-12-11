"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export function Stagger({
  children,
  className,
  staggerDelay = 0.06,
  eager,
}: {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  /** Above-the-fold content: render visible from SSR, no animation. */
  eager?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  if (eager) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10% 0px" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: reduceMotion ? 0 : staggerDelay },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={{
        hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
