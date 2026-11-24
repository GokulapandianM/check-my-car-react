import { cn } from "@/lib/utils/cn";

export interface PillOption {
  label: string;
  value: string;
}

interface SinglePillSelectorProps {
  options: PillOption[];
  value: string;
  onChange: (value: string) => void;
  multiSelect?: false;
  ariaLabel: string;
}

interface MultiPillSelectorProps {
  options: PillOption[];
  value: string[];
  onChange: (value: string[]) => void;
  multiSelect: true;
  ariaLabel: string;
}

export type PillSelectorProps = SinglePillSelectorProps | MultiPillSelectorProps;

/**
 * Generic pill/chip group used for fuel type, transmission, buyer/seller,
 * and city — anywhere the source renders a row of selectable capsule
 * buttons. `multiSelect` switches `value`/`onChange` to array form via a
 * discriminated union, so callers get real type safety on both branches.
 */
export function PillSelector(props: PillSelectorProps) {
  const isSelected = (optionValue: string) =>
    props.multiSelect ? props.value.includes(optionValue) : props.value === optionValue;

  const handleSelect = (optionValue: string) => {
    if (props.multiSelect) {
      const next = props.value.includes(optionValue)
        ? props.value.filter((v) => v !== optionValue)
        : [...props.value, optionValue];
      props.onChange(next);
    } else {
      props.onChange(optionValue);
    }
  };

  return (
    <div role="group" aria-label={props.ariaLabel} className="flex flex-wrap gap-[9px]">
      {props.options.map((option) => {
        const active = isSelected(option.value);
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => handleSelect(option.value)}
            className={cn(
              "flex h-11 items-center justify-center gap-1.5 rounded-full border-[1.5px] px-[18px] text-sm font-semibold transition-all",
              active
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-white text-foreground hover:border-primary/40"
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
