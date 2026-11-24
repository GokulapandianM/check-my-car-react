import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  /** For actions that open a modal instead of navigating (e.g. "Add Your First Vehicle") — takes precedence over `actionHref` when both are set. */
  onAction?: () => void;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-14 text-center">
      <div className="mx-auto mb-[18px] flex h-16 w-16 items-center justify-center rounded-full bg-gray-50 text-muted-foreground">
        <Icon className="h-[30px] w-[30px]" strokeWidth={1.8} />
      </div>
      <h3 className="mb-1.5 text-lg font-semibold text-foreground">{title}</h3>
      <p className="mx-auto mb-5 max-w-xs text-sm text-muted-foreground">{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} className="rounded-[10px]">
          {actionLabel}
        </Button>
      )}
      {actionLabel && !onAction && actionHref && (
        <Button asChild className="rounded-[10px]">
          <Link href={actionHref}>{actionLabel}</Link>
        </Button>
      )}
    </div>
  );
}
