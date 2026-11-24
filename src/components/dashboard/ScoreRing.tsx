"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils/cn";

export interface ScoreRingProps {
  score: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

const SIZE_PX: Record<NonNullable<ScoreRingProps["size"]>, number> = {
  sm: 48,
  md: 64,
  lg: 88,
};

function colorForScore(score: number): string {
  if (score >= 85) return "#15803d";
  if (score >= 60) return "#b45309";
  return "#c9282f";
}

/**
 * Distinct from the marketing service pages' `AnimatedScoreRing` (always
 * green) — dashboard reports span the full range, so this color-codes by
 * threshold (green 85+, amber 60-84, red <60) instead. Same count-up-on-
 * scroll mechanism (useInView + rAF), just parameterized by size preset.
 */
export function ScoreRing({ score, size = "md", showLabel = true }: ScoreRingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [displayScore, setDisplayScore] = useState(0);
  const px = SIZE_PX[size];
  const color = colorForScore(score);

  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - displayScore / 100);

  useEffect(() => {
    if (!isInView) return;
    const duration = 800;
    const start = performance.now();

    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      setDisplayScore(Math.round(progress * score));
      if (progress < 1) requestAnimationFrame(tick);
    }
    const frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, score]);

  return (
    <div
      ref={ref}
      className="relative flex shrink-0 items-center justify-center"
      style={{ width: px, height: px }}
    >
      <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="#e5e7eb" strokeWidth="10" />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.1s linear" }}
        />
      </svg>
      {showLabel && (
        <span
          className={cn(
            "absolute font-heading font-bold text-foreground",
            size === "sm" ? "text-sm" : size === "md" ? "text-base" : "text-2xl"
          )}
        >
          {displayScore}
        </span>
      )}
    </div>
  );
}
