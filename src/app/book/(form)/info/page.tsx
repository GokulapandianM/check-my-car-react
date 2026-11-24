"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { infoSchema, type InfoFormValues } from "@/lib/validations/booking";
import { useBookingStore } from "@/lib/store/bookingStore";
import { useAuth } from "@/lib/hooks/useAuth";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { useRegisterFormActions } from "@/components/booking/FormActionsContext";
import { StepContainer } from "@/components/booking/StepContainer";
import { PillSelector } from "@/components/booking/PillSelector";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { STEP_ROUTES } from "@/lib/booking/steps";

const ROLE_OPTIONS = [
  { label: "Buyer", value: "buyer" },
  { label: "Seller", value: "seller" },
];

const HEAR_ABOUT_OPTIONS = ["Google Search", "Instagram", "Friend / Referral", "YouTube", "Other"];

function InfoStepSkeleton() {
  return (
    <StepContainer title="Where should we send the report?" subtitle="You'll receive updates via SMS and email.">
      <Skeleton className="mb-5 h-12 rounded-[10px]" />
      <Skeleton className="mb-5 h-12 rounded-[10px]" />
      <Skeleton className="h-12 rounded-[10px]" />
    </StepContainer>
  );
}

export default function InfoStepPage() {
  return (
    <AuthGuard fallback={<InfoStepSkeleton />}>
      <InfoStepContent />
    </AuthGuard>
  );
}

function InfoStepContent() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { userType, agreedToTerms, whatsappUpdates, updateField } = useBookingStore();
  const [isLoading, setIsLoading] = useState(false);
  const [hearAbout, setHearAbout] = useState("");

  const {
    setValue,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<InfoFormValues>({
    resolver: zodResolver(infoSchema),
    mode: "onChange",
    defaultValues: { agreedToTerms: (agreedToTerms as true) || undefined },
  });

  const values = watch();

  const onSubmit = handleSubmit(() => {
    if (!user) return;
    updateField("fullName", user.fullName);
    updateField("email", user.email);
    updateField("phone", user.phone);
    setIsLoading(true);
    setTimeout(() => {
      router.push(STEP_ROUTES[4].path);
    }, 320);
  });

  useRegisterFormActions({
    onContinue: onSubmit,
    onBack: () => router.push(STEP_ROUTES[2].path),
    isLoading,
    canContinue: infoSchema.safeParse(values).success,
    ctaLabel: "Continue →",
  });

  const handleRoleChange = (value: string) => {
    updateField("userType", value as "buyer" | "seller");
  };

  const handleLogoutAndSwitch = async () => {
    await logout();
    router.push("/auth/login?redirect=/book/info");
  };

  if (!user) return <InfoStepSkeleton />;

  return (
    <StepContainer
      title="Where should we send the report?"
      subtitle="You'll receive updates via SMS and email."
    >
      <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-border bg-gray-50 px-5 py-4">
        <div>
          <div className="text-[14.5px] font-semibold text-foreground">{user.fullName}</div>
          <div className="text-[13px] text-muted-foreground">{user.email}</div>
          <div className="text-[13px] text-muted-foreground">{user.phone}</div>
        </div>
        <button
          type="button"
          onClick={handleLogoutAndSwitch}
          className="whitespace-nowrap text-[13px] font-semibold text-primary hover:underline"
        >
          Not you? Log out
        </button>
      </div>

      <div className="mb-6">
        <label className="mb-2.5 block text-[13.5px] font-semibold text-foreground">
          Are you the buyer or seller?
        </label>
        <PillSelector
          options={ROLE_OPTIONS}
          value={userType ?? ""}
          onChange={handleRoleChange}
          ariaLabel="Are you the buyer or seller?"
        />
      </div>

      <div className="mb-7">
        <label className="mb-2 block text-[13.5px] font-semibold text-foreground" htmlFor="hearAbout">
          How did you hear about us? <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <Select value={hearAbout} onValueChange={setHearAbout}>
          <SelectTrigger id="hearAbout" className="h-12 rounded-[10px] border-[1.5px] px-3 text-[15px]">
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent>
            {HEAR_ABOUT_OPTIONS.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <label className="mb-1 flex cursor-pointer items-start gap-[11px]">
        <Checkbox
          checked={values.agreedToTerms === true}
          onCheckedChange={(checked) => {
            const value = checked === true;
            setValue("agreedToTerms", (value ? true : undefined) as unknown as true, {
              shouldValidate: true,
            });
            updateField("agreedToTerms", value);
          }}
          className="mt-0.5"
        />
        <span className="text-[13.5px] text-foreground">
          I agree to the{" "}
          <Link href="/terms" className="underline">
            Terms of Service
          </Link>{" "}
          &amp;{" "}
          <Link href="/privacy" className="underline">
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      {errors.agreedToTerms && (
        <p className="mb-3 text-[12.5px] font-medium text-destructive">{errors.agreedToTerms.message}</p>
      )}

      <label className="mt-3 flex cursor-pointer items-start gap-[11px]">
        <Checkbox
          checked={whatsappUpdates}
          onCheckedChange={(checked) => updateField("whatsappUpdates", checked === true)}
          className="mt-0.5"
        />
        <span className="text-[13.5px] text-muted-foreground">Send me updates via WhatsApp.</span>
      </label>
    </StepContainer>
  );
}
