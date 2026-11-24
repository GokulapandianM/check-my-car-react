import { Check, X } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/Reveal";

const FEATURES = [
  "Independent & unbiased inspection",
  "Certified automotive inspector",
  "On-site at the showroom",
  "Detailed photo report",
  "Written dealer acknowledgement",
  "Protects your warranty claims",
];

const COLUMNS = ["Check My Car PDI", "Dealer's Own Check", "Skip PDI Entirely"];

/**
 * Us-vs-Dealer's-Own-Check-vs-Skip-PDI comparison table for the New Car
 * PDI page. Same pattern as the Used Car page's comparison table, but
 * distinct rows/columns so the two pages don't read identically. New
 * content — not present in the source design.
 */
export function PDIComparisonSection() {
  return (
    <section className="py-20">
      <Container>
        <div className="mb-[52px] text-center">
          <div className="mb-2.5 text-sm font-semibold uppercase tracking-[0.06em] text-primary">
            Why Us
          </div>
          <h2 className="font-heading text-[clamp(28px,4vw,40px)] font-bold text-foreground">
            What Makes Check My Car PDI Different
          </h2>
        </div>

        <Reveal>
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-card">
                  <th className="p-4 text-sm font-semibold text-muted-foreground">
                    Feature
                  </th>
                  {COLUMNS.map((col, index) => (
                    <th
                      key={col}
                      className={
                        index === 0
                          ? "p-4 text-center text-sm font-bold text-primary"
                          : "p-4 text-center text-sm font-semibold text-muted-foreground"
                      }
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FEATURES.map((feature, rowIndex) => (
                  <tr
                    key={feature}
                    className={rowIndex % 2 === 1 ? "bg-[#F8F9FA]" : "bg-white"}
                  >
                    <td className="border-t border-border p-4 text-sm text-foreground">
                      {feature}
                    </td>
                    {COLUMNS.map((col, colIndex) => (
                      <td
                        key={col}
                        className="border-t border-border p-4 text-center"
                      >
                        {colIndex === 0 ? (
                          <Check
                            className="mx-auto h-5 w-5 text-success"
                            strokeWidth={3}
                          />
                        ) : (
                          <X
                            className="mx-auto h-5 w-5 text-destructive"
                            strokeWidth={3}
                          />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
