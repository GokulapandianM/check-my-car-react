"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PillSelector } from "@/components/booking/PillSelector";
import { useBrandsQuery } from "@/lib/hooks/useBrandsQuery";
import { useModelsQuery } from "@/lib/hooks/useModelsQuery";
import type { CreateVehicleRequest, Vehicle } from "@/types/vehicle.types";

interface VehicleFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vehicle?: Vehicle | null;
  isSubmitting: boolean;
  onSubmit: (input: CreateVehicleRequest) => void;
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/** Mirrors the booking flow's own Vehicle step exactly — real brands/models/years/fuel-transmission options derived from the selected model, not a static mock list. */
export function VehicleFormModal({ open, onOpenChange, vehicle, isSubmitting, onSubmit }: VehicleFormModalProps) {
  const [brandId, setBrandId] = useState("");
  const [modelId, setModelId] = useState("");
  const [year, setYear] = useState("");
  const [fuelType, setFuelType] = useState("");
  const [transmission, setTransmission] = useState("");
  const [color, setColor] = useState("");
  const [registration, setRegistration] = useState("");
  const [vin, setVin] = useState("");
  const [odometer, setOdometer] = useState("");

  const { data: brands, isLoading: brandsLoading } = useBrandsQuery();
  const { data: models, isLoading: modelsLoading } = useModelsQuery(brandId || null);
  const selectedModel = models?.find((m) => m._id === modelId);

  useEffect(() => {
    if (!open) return;
    if (vehicle) {
      setBrandId(vehicle.brandId._id);
      setModelId(vehicle.modelId._id);
      setYear(String(vehicle.year));
      setFuelType(vehicle.fuelType);
      setTransmission(vehicle.transmissionType);
      setColor(vehicle.color ?? "");
      setRegistration(vehicle.registrationNumber ?? "");
      setVin(vehicle.vin ?? "");
      setOdometer(vehicle.odometer != null ? String(vehicle.odometer) : "");
    } else {
      setBrandId("");
      setModelId("");
      setYear("");
      setFuelType("");
      setTransmission("");
      setColor("");
      setRegistration("");
      setVin("");
      setOdometer("");
    }
  }, [open, vehicle]);

  const years = selectedModel
    ? Array.from(
        { length: selectedModel.yearsAvailable.to - selectedModel.yearsAvailable.from + 1 },
        (_, i) => selectedModel.yearsAvailable.to - i
      )
    : [];
  const fuelOptions = (selectedModel?.fuelTypes ?? []).map((f) => ({ label: capitalize(f), value: f }));
  const transmissionOptions = (selectedModel?.transmissionTypes ?? []).map((t) => ({
    label: capitalize(t),
    value: t,
  }));

  const canSave = Boolean(brandId && modelId && year && fuelType && transmission);

  const handleSave = () => {
    if (!canSave) return;
    onSubmit({
      brandId,
      modelId,
      year: Number(year),
      fuelType: fuelType as CreateVehicleRequest["fuelType"],
      transmission: transmission as CreateVehicleRequest["transmission"],
      color: color || undefined,
      registrationNumber: registration.trim() ? registration.trim().toUpperCase() : undefined,
      vin: vin || undefined,
      odometer: odometer ? Number(odometer) : undefined,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{vehicle ? "Edit Vehicle" : "Add Vehicle"}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-foreground">Brand</label>
              {brandsLoading ? (
                <Skeleton className="h-11 rounded-[9px]" />
              ) : (
                <Select
                  value={brandId}
                  onValueChange={(value) => {
                    setBrandId(value);
                    setModelId("");
                    setYear("");
                    setFuelType("");
                    setTransmission("");
                  }}
                >
                  <SelectTrigger className="h-11 rounded-[9px]">
                    <SelectValue placeholder="Select brand" />
                  </SelectTrigger>
                  <SelectContent>
                    {(brands ?? []).map((b) => (
                      <SelectItem key={b._id} value={b._id}>
                        {b.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-foreground">Model</label>
              {modelsLoading ? (
                <Skeleton className="h-11 rounded-[9px]" />
              ) : (
                <Select
                  value={modelId}
                  onValueChange={(value) => {
                    setModelId(value);
                    setYear("");
                    setFuelType("");
                    setTransmission("");
                  }}
                  disabled={!brandId}
                >
                  <SelectTrigger className="h-11 rounded-[9px]">
                    <SelectValue placeholder="Select model" />
                  </SelectTrigger>
                  <SelectContent>
                    {(models ?? []).map((m) => (
                      <SelectItem key={m._id} value={m._id}>
                        {m.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-foreground">Year</label>
              <Select value={year} onValueChange={setYear} disabled={!selectedModel}>
                <SelectTrigger className="h-11 rounded-[9px]">
                  <SelectValue placeholder="Select year" />
                </SelectTrigger>
                <SelectContent>
                  {years.map((y) => (
                    <SelectItem key={y} value={String(y)}>
                      {y}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-foreground">
                Registration Number <span className="font-normal text-muted-foreground">(optional)</span>
              </label>
              <Input
                value={registration}
                onChange={(e) => setRegistration(e.target.value.toUpperCase())}
                placeholder="TN09CB4021"
                className="h-11 rounded-[9px] uppercase"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[13px] font-semibold text-foreground">Fuel Type</label>
            <PillSelector options={fuelOptions} value={fuelType} onChange={setFuelType} ariaLabel="Fuel Type" />
          </div>

          <div>
            <label className="mb-1.5 block text-[13px] font-semibold text-foreground">Transmission</label>
            <PillSelector
              options={transmissionOptions}
              value={transmission}
              onChange={setTransmission}
              ariaLabel="Transmission"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-foreground">
                Color <span className="font-normal text-muted-foreground">(optional)</span>
              </label>
              <Input
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder="e.g. Polar White"
                className="h-11 rounded-[9px]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-foreground">
                Current Odometer <span className="font-normal text-muted-foreground">(km)</span>
              </label>
              <Input
                value={odometer}
                onChange={(e) => setOdometer(e.target.value.replace(/\D/g, ""))}
                placeholder="e.g. 45000"
                className="h-11 rounded-[9px]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[13px] font-semibold text-foreground">
              VIN <span className="font-normal text-muted-foreground">(optional)</span>
            </label>
            <Input
              value={vin}
              onChange={(e) => setVin(e.target.value.toUpperCase())}
              placeholder="17-character chassis number"
              className="h-11 rounded-[9px] uppercase"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!canSave || isSubmitting}>
            {isSubmitting ? "Saving…" : "Save Vehicle"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
