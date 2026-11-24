"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const VARIANTS_BY_DIRECTION: Record<"up" | "left" | "right", Variants> = {
  up: {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  },
  left: {
    hidden: { opacity: 0, x: -24 },
    visible: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 24 },
    visible: { opacity: 1, x: 0 },
  },
};

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right";
}

/**
 * Fades and slides children into view once, the first time they scroll
 * into the viewport. Isolated as its own client component so section
 * components that use it can otherwise stay server components. Defaults
 * to sliding up; "left"/"right" is used for side-by-side contrast layouts
 * (e.g. a problem/solution split) where each side should enter from its
 * own edge.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  direction = "up",
}: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={VARIANTS_BY_DIRECTION[direction]}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
