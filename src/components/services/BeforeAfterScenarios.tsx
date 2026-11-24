import { Reveal } from "@/components/shared/Reveal";

export interface Scenario {
  emoji: string;
  title: string;
  description: string;
  tag: string;
  tagColor: string;
  tagBg: string;
  bg: string;
  border: string;
}

interface BeforeAfterScenariosProps {
  scenarios: Scenario[];
}

/**
 * Grid of outcome cards (e.g. best/okay/worst case), each with an emoji,
 * a short outcome description, and a colored tag. Keeps the source
 * design's actual emoji characters rather than lucide icons — they
 * carry the red/green/amber identity directly.
 */
export function BeforeAfterScenarios({ scenarios }: BeforeAfterScenariosProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {scenarios.map((scenario, index) => (
        <Reveal key={scenario.title} delay={index * 0.1}>
          <div
            className="h-full rounded-2xl border p-7"
            style={{ backgroundColor: scenario.bg, borderColor: scenario.border }}
          >
            <div className="mb-3.5 text-[34px] leading-none">{scenario.emoji}</div>
            <h3 className="mb-2.5 text-[17px] font-semibold text-foreground">
              {scenario.title}
            </h3>
            <p className="text-[14.5px] leading-relaxed text-[#4b5563]">
              {scenario.description}
            </p>
            <div
              className="mt-4 inline-block rounded-lg px-3 py-1.5 text-[13px] font-bold"
              style={{ color: scenario.tagColor, backgroundColor: scenario.tagBg }}
            >
              {scenario.tag}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
