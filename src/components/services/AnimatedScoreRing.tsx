"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface AnimatedScoreRingProps {
  score: number;
  size?: number;
  label?: string;
  labelColor?: string;
}

/**
 * SVG score ring that animates its stroke and the displayed number from
 * 0 up to `score` once it scrolls into view. Shared across every service
 * page's report mockup — the only genuinely stateful piece among them.
 */
export function AnimatedScoreRing({
  score,
  size = 88,
  label = "GOOD",
  labelColor = "#15803d",
}: AnimatedScoreRingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [displayScore, setDisplayScore] = useState(0);

  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - displayScore / 100);

  useEffect(() => {
    if (!isInView) return;
    const duration = 900;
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
      style={{ width: size, height: size }}
    >
      <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="10"
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="#15803d"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.1s linear" }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="font-heading text-2xl font-bold text-foreground">
          {displayScore}
        </span>
        <span
          className="text-[10px] font-semibold uppercase tracking-wide"
          style={{ color: labelColor }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
