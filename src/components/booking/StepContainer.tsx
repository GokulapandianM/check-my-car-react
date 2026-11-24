import type { ReactNode } from "react";

export interface StepContainerProps {
  title: string;
  subtitle?: string;
  badge?: ReactNode;
  children: ReactNode;
}

/**
 * The `stepPane` wrapper every step's content sits inside — consistent
 * heading treatment plus the fade-up entrance the source applies to each
 * step pane on mount.
 */
export function StepContainer({ title, subtitle, badge, children }: StepContainerProps) {
  return (
    <div className="animate-fadeUp">
      {badge}
      <h1 className="mb-2 font-heading text-[30px] font-bold text-foreground">{title}</h1>
      {subtitle && <p className="mb-8 text-[15px] text-muted-foreground">{subtitle}</p>}
      {children}
    </div>
  );
}
