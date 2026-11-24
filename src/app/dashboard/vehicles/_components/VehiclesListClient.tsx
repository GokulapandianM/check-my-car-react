"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { AlertCircle, Car, Plus } from "lucide-react";
import { VehicleCard } from "@/components/dashboard/VehicleCard";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { LoadingSkeleton } from "@/components/dashboard/LoadingSkeleton";
import { ConfirmDialog } from "@/components/dashboard/ConfirmDialog";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";
import { useVehiclesQuery } from "@/lib/hooks/useVehiclesQuery";
import { useAddVehicleMutation } from "@/lib/hooks/useAddVehicleMutation";
import { useUpdateVehicleMutation } from "@/lib/hooks/useUpdateVehicleMutation";
import { useDeleteVehicleMutation } from "@/lib/hooks/useDeleteVehicleMutation";
import type { ApiError } from "@/types/api.types";
import type { CreateVehicleRequest, Vehicle } from "@/types/vehicle.types";
import { VehicleFormModal } from "./VehicleFormModal";

function errorMessage(err: unknown, fallback: string): string {
  return (err as unknown as ApiError)?.message || fallback;
}

export function VehiclesListClient() {
  const router = useRouter();
  const { data: vehicles, isLoading, isError, refetch } = useVehiclesQuery();
  const addVehicle = useAddVehicleMutation();
  const updateVehicle = useUpdateVehicleMutation();
  const deleteVehicle = useDeleteVehicleMutation();

  const [formOpen, setFormOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Vehicle | null>(null);

  const openAddForm = () => {
    setEditingVehicle(null);
    setFormOpen(true);
  };

  const openEditForm = (vehicle: Vehicle) => {
    setEditingVehicle(vehicle);
    setFormOpen(true);
  };

  const handleSubmit = (input: CreateVehicleRequest) => {
    if (editingVehicle) {
      updateVehicle.mutate(
        { id: editingVehicle._id, data: input },
        {
          onSuccess: () => {
            toast.success("Vehicle updated successfully");
            setFormOpen(false);
          },
          onError: (err) => toast.error(errorMessage(err, "Couldn't update vehicle. Please try again.")),
        }
      );
    } else {
      addVehicle.mutate(input, {
        onSuccess: () => {
          toast.success("Vehicle added successfully");
          setFormOpen(false);
        },
        onError: (err) => toast.error(errorMessage(err, "Couldn't add vehicle. Please try again.")),
      });
    }
  };

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    deleteVehicle.mutate(deleteTarget._id, {
      onSuccess: () => {
        toast.success("Vehicle removed");
        setDeleteTarget(null);
      },
      onError: (err) => toast.error(errorMessage(err, "Couldn't remove vehicle. Please try again.")),
    });
  };

  const isSaving = addVehicle.isPending || updateVehicle.isPending;

  if (isError) {
    return (
      <div className="max-w-[760px]">
        <EmptyState
          icon={AlertCircle}
          title="Couldn't load your vehicles"
          description="Something went wrong. Please try again."
          actionLabel="Try Again"
          onAction={() => void refetch()}
        />
      </div>
    );
  }

  return (
    <div className="max-w-[760px] animate-fadeUp">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-heading text-[clamp(24px,4vw,32px)] font-bold text-foreground">My Vehicles</h1>
        <Button onClick={openAddForm} className="rounded-[10px]">
          <Plus className="h-4 w-4" /> Add Vehicle
        </Button>
      </div>

      {isLoading ? (
        <LoadingSkeleton type="card" count={2} />
      ) : !vehicles || vehicles.length === 0 ? (
        <EmptyState
          icon={Car}
          title="No vehicles saved"
          description="Save a vehicle to book inspections faster next time."
          actionLabel="Add Your First Vehicle"
          onAction={openAddForm}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {vehicles.map((vehicle, index) => (
            <Reveal key={vehicle._id} delay={index * 0.06}>
              <VehicleCard
                vehicle={vehicle}
                onEdit={() => openEditForm(vehicle)}
                onDelete={() => setDeleteTarget(vehicle)}
                onBookInspection={() => router.push("/book")}
              />
            </Reveal>
          ))}
          <button
            type="button"
            onClick={openAddForm}
            className="flex min-h-[160px] flex-col items-center justify-center gap-2.5 rounded-2xl border-2 border-dashed border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Plus className="h-5 w-5" />
            <span className="text-[15px] font-semibold">Add New Vehicle</span>
          </button>
        </div>
      )}

      <VehicleFormModal
        open={formOpen}
        onOpenChange={setFormOpen}
        vehicle={editingVehicle}
        isSubmitting={isSaving}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Remove this vehicle?"
        description={
          deleteTarget
            ? `${deleteTarget.brandId.name} ${deleteTarget.modelId.name} (${deleteTarget.registrationNumber ?? "no registration"}) will be removed from your saved vehicles. This won't affect any past bookings.`
            : ""
        }
        confirmLabel="Remove Vehicle"
        isConfirming={deleteVehicle.isPending}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}
