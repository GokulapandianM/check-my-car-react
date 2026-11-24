import { FormActionsProvider, ConnectedFormActions } from "@/components/booking/FormActionsContext";
import { LeftSummaryRail } from "@/components/booking/LeftSummaryRail";
import { MobileSummaryAccordion } from "@/components/booking/MobileSummaryAccordion";
import { BookingTopBar } from "@/components/booking/BookingTopBar";

/**
 * Shared split-screen chrome for the 6 booking steps (Location → Payment).
 * The confirmation page lives outside this route group entirely (own
 * full-screen layout, no rail/step-counter/action-bar) since it isn't
 * another step pane — it replaces the whole flow the way the source's
 * `done` state does.
 */
export default function BookingFormLayout({ children }: { children: React.ReactNode }) {
  return (
    <FormActionsProvider>
      <div className="grid min-h-screen grid-cols-1 bg-white min-[901px]:grid-cols-[minmax(360px,40%)_1fr]">
        <LeftSummaryRail />
        <div className="flex min-h-screen flex-col">
          <MobileSummaryAccordion />
          <BookingTopBar />
          <main className="mx-auto w-full max-w-[640px] flex-1 px-6 pb-10 pt-2 md:px-10">
            {children}
          </main>
          <ConnectedFormActions />
        </div>
      </div>
    </FormActionsProvider>
  );
}
