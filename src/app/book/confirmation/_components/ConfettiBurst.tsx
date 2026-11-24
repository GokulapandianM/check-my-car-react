"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

const COLORS = ["#E8333A", "#16A34A", "#2563EB", "#F59E0B", "#8B5CF6"];

interface ConfettiPiece {
  id: number;
  x: number;
  rotate: number;
  color: string;
  delay: number;
}

function generatePieces(count: number): ConfettiPiece[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: (Math.random() - 0.5) * 340,
    rotate: Math.random() * 360,
    color: COLORS[i % COLORS.length],
    delay: Math.random() * 0.15,
  }));
}

/**
 * Small dependency-free confetti burst built on Framer Motion (already a
 * dependency) rather than pulling in a new npm package for one decorative
 * moment on the confirmation page. Purely presentational.
 */
export function ConfettiBurst() {
  const pieces = useMemo(() => generatePieces(24), []);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 flex justify-center overflow-hidden"
    >
      {pieces.map((piece) => (
        <motion.span
          key={piece.id}
          initial={{ opacity: 1, x: 0, y: -20, rotate: 0 }}
          animate={{ opacity: 0, x: piece.x, y: 220, rotate: piece.rotate }}
          transition={{ duration: 1.1, delay: piece.delay, ease: "easeOut" }}
          className="absolute h-2.5 w-2.5 rounded-sm"
          style={{ background: piece.color }}
        />
      ))}
    </div>
  );
}
