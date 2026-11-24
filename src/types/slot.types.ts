export type SlotPeriod = "morning" | "afternoon" | "evening";

export interface TimeSlot {
  time: string;
  period: SlotPeriod;
  available: boolean;
  spotsLeft: number;
}

export interface AvailableSlotsResult {
  date: string;
  city: string;
  slots: TimeSlot[];
}

export interface AvailableDateResult {
  date: string;
  hasAvailability: boolean;
  totalAvailable: number;
}
