const CHECKPOINT_DOTS = [
  { x: "22%", y: "34%", delay: "0s" },
  { x: "46%", y: "26%", delay: "0.4s" },
  { x: "70%", y: "40%", delay: "0.8s" },
  { x: "30%", y: "70%", delay: "1.2s" },
  { x: "62%", y: "70%", delay: "1.6s" },
];

/**
 * Hero mockup for the New Car PDI page: a car silhouette with pulsing
 * red checkpoint dots, matching the source design's staggered CSS
 * animation exactly. Pure CSS — no client JS.
 */
export function CarInspectionIllustration() {
  return (
    <div className="animate-floaty rounded-[20px] border border-border bg-white p-7 shadow">
      <div className="relative py-6">
        <svg viewBox="0 0 320 130" className="h-auto w-full">
          <path
            d="M20 95 L48 60 Q54 52 66 50 L120 46 Q140 40 162 42 L232 48 Q262 52 288 72 L300 82 Q306 86 306 95 L306 104 Q306 108 302 108 L20 108 Q16 108 16 104 L16 99 Q16 95 20 95 Z"
            fill="#F8F9FA"
            stroke="#111827"
            strokeWidth="2.5"
          />
          <path
            d="M70 50 L118 47 L118 74 L58 76 Z M126 47 L200 46 L232 74 L126 74 Z"
            fill="#fff"
            stroke="#111827"
            strokeWidth="2"
          />
          <circle cx="86" cy="108" r="17" fill="#111827" />
          <circle cx="86" cy="108" r="7" fill="#F8F9FA" />
          <circle cx="250" cy="108" r="17" fill="#111827" />
          <circle cx="250" cy="108" r="7" fill="#F8F9FA" />
        </svg>
        {CHECKPOINT_DOTS.map((dot, index) => (
          <span
            key={index}
            className="animate-pulseDot absolute h-3.5 w-3.5 rounded-full border-[3px] border-white bg-primary shadow-[0_0_0_2px_#E8333A]"
            style={{ left: dot.x, top: dot.y, animationDelay: dot.delay }}
          />
        ))}
      </div>
      <div className="mt-2 text-center text-[13px] text-muted-foreground">
        40+ delivery checkpoints verified
      </div>
    </div>
  );
}
