import { cn } from "@/lib/utils/cn";

export interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
  stepLabels: string[];
  /** "full" = dark-rail sub-stepper (label + dots + gradient bar). "bar" = the thin progress line under the mobile accordion header. */
  variant?: "full" | "bar";
}

/**
 * Pure presentational progress indicator — no store access, so it renders
 * identically whether fed by the desktop rail or the mobile accordion.
 */
export function StepIndicator({
  currentStep,
  totalSteps,
  stepLabels,
  variant = "full",
}: StepIndicatorProps) {
  const progressPct = `${(currentStep / totalSteps) * 100}%`;

  if (variant === "bar") {
    return (
      <div className="h-1 bg-black/[0.08]">
        <div
          className="h-full bg-primary transition-[width] duration-400 ease-out"
          style={{ width: progressPct }}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-semibold text-white/85">
          Step {currentStep} of {totalSteps} — {stepLabels[currentStep - 1]}
        </span>
        <div className="flex gap-1.5">
          {stepLabels.map((label, i) => (
            <span
              key={label}
              className={cn(
                "h-[7px] w-[7px] rounded-full",
                i < currentStep ? "bg-primary" : "bg-white/25"
              )}
            />
          ))}
        </div>
      </div>
      <div className="h-[5px] overflow-hidden rounded-full bg-white/[0.12]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-[#ff6b70] transition-[width] duration-400 ease-out"
          style={{ width: progressPct }}
        />
      </div>
    </div>
  );
}
