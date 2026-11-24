import { Car, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Vehicle } from "@/types/vehicle.types";

export interface VehicleCardProps {
  vehicle: Vehicle;
  onEdit: () => void;
  onDelete: () => void;
  onBookInspection: () => void;
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/**
 * Fuel/transmission/odometer chips and the "Book Inspection" action are
 * genuinely new content vs. the source's flat name+reg row — per the
 * mega-prompt's explicit Route 6 field list.
 */
export function VehicleCard({ vehicle, onEdit, onDelete, onBookInspection }: VehicleCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-4">
          <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Car className="h-[26px] w-[26px]" />
          </div>
          <div>
            <div className="font-heading text-base font-bold text-foreground">
              {vehicle.brandId.name} {vehicle.modelId.name} · {vehicle.year}
            </div>
            <div className="text-[13px] text-muted-foreground">{vehicle.registrationNumber ?? "No registration on file"}</div>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Edit vehicle"
            onClick={onEdit}
            className="flex h-[38px] w-[38px] items-center justify-center rounded-[9px] border border-border bg-gray-50 text-muted-foreground transition-colors hover:text-foreground"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Delete vehicle"
            onClick={onDelete}
            className="flex h-[38px] w-[38px] items-center justify-center rounded-[9px] border border-border bg-gray-50 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 text-[12.5px] text-muted-foreground">
        <span className="rounded-md bg-gray-50 px-2.5 py-1">{capitalize(vehicle.fuelType)}</span>
        <span className="rounded-md bg-gray-50 px-2.5 py-1">{capitalize(vehicle.transmissionType)}</span>
        {vehicle.odometer != null && (
          <span className="rounded-md bg-gray-50 px-2.5 py-1">
            {vehicle.odometer.toLocaleString("en-IN")} km
          </span>
        )}
      </div>

      <Button onClick={onBookInspection} className="rounded-[9px]">
        Book Inspection
      </Button>
    </div>
  );
}
