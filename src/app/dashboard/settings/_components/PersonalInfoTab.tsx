"use client";

import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { indianPhoneRegex } from "@/lib/validations/booking";
import { useUser } from "@/lib/hooks/useUser";
import { useUpdateProfile } from "@/lib/hooks/useUpdateProfile";
import { usersApi } from "@/lib/api/users.api";
import { authApi } from "@/lib/api/auth.api";
import type { ApiError } from "@/types/api.types";

const GENDER_OPTIONS = [
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
  { label: "Other", value: "other" },
];

function errorMessage(err: unknown, fallback: string): string {
  return (err as ApiError)?.message || fallback;
}

/** Inline "change + verify via OTP" flow shared by email and phone — each field's own
 * new-value/otp state lives in the parent so the two can be independent. */
interface ContactChangeSectionProps {
  label: string;
  currentValue: string;
  verified: boolean;
  editing: boolean;
  onStartEdit: () => void;
  onCancel: () => void;
  newValue: string;
  onNewValueChange: (value: string) => void;
  isValidFormat: boolean;
  otpSent: boolean;
  otp: string;
  onOtpChange: (value: string) => void;
  onSendOtp: () => void;
  onConfirm: () => void;
  isSending: boolean;
  isConfirming: boolean;
  inputPrefix?: string;
}

function ContactChangeSection({
  label,
  currentValue,
  verified,
  editing,
  onStartEdit,
  onCancel,
  newValue,
  onNewValueChange,
  isValidFormat,
  otpSent,
  otp,
  onOtpChange,
  onSendOtp,
  onConfirm,
  isSending,
  isConfirming,
  inputPrefix,
}: ContactChangeSectionProps) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      {!editing ? (
        <div className="flex h-11 items-center gap-2.5">
          <span className="flex-1 rounded-[9px] border border-input bg-gray-50 px-3 py-2.5 text-sm">
            {currentValue}
          </span>
          {verified ? (
            <div className="flex items-center gap-1.5 whitespace-nowrap rounded-[9px] border border-success/30 bg-success-bg px-3 py-2.5 text-xs font-semibold text-success">
              <CheckCircle2 className="h-3.5 w-3.5" /> Verified
            </div>
          ) : (
            <span className="whitespace-nowrap text-xs font-medium text-muted-foreground">
              Not verified
            </span>
          )}
          <Button type="button" variant="outline" className="rounded-[9px]" onClick={onStartEdit}>
            Change
          </Button>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex gap-2">
            {inputPrefix && (
              <div className="flex h-11 items-center rounded-[9px] border border-input bg-gray-50 px-3 text-sm font-medium text-muted-foreground">
                {inputPrefix}
              </div>
            )}
            <Input
              value={newValue}
              onChange={(e) => onNewValueChange(e.target.value)}
              className="h-11 flex-1 rounded-[9px]"
              disabled={otpSent}
            />
            {!otpSent ? (
              <Button
                type="button"
                variant="outline"
                className="rounded-[9px]"
                disabled={!isValidFormat || isSending}
                onClick={onSendOtp}
              >
                {isSending ? "Sending…" : "Send OTP"}
              </Button>
            ) : (
              <Button type="button" variant="ghost" className="rounded-[9px]" onClick={onCancel}>
                Cancel
              </Button>
            )}
          </div>
          {otpSent && (
            <div className="flex gap-2">
              <Input
                value={otp}
                onChange={(e) => onOtpChange(e.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="6-digit OTP"
                maxLength={6}
                inputMode="numeric"
                className="h-11 flex-1 rounded-[9px]"
              />
              <Button
                type="button"
                className="rounded-[9px]"
                disabled={otp.length !== 6 || isConfirming}
                onClick={onConfirm}
              >
                {isConfirming ? "Confirming…" : "Confirm"}
              </Button>
            </div>
          )}
          {!otpSent && (
            <button type="button" onClick={onCancel} className="text-xs font-medium text-muted-foreground hover:underline">
              Cancel
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function PersonalInfoTab() {
  const { data: user } = useUser();
  const updateProfile = useUpdateProfile();
  const queryClient = useQueryClient();

  const [fullName, setFullName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [gender, setGender] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressCity, setAddressCity] = useState("");
  const [addressState, setAddressState] = useState("");
  const [addressPincode, setAddressPincode] = useState("");

  useEffect(() => {
    if (!user) return;
    setFullName(user.fullName);
    setDateOfBirth(user.dateOfBirth ?? "");
    setGender(user.gender ?? "");
    setAddressLine1(user.address?.line1 ?? "");
    setAddressCity(user.address?.city ?? "");
    setAddressState(user.address?.state ?? "");
    setAddressPincode(user.address?.pincode ?? "");
  }, [user]);

  const handleSave = () => {
    updateProfile.mutate(
      {
        fullName,
        dateOfBirth: dateOfBirth || undefined,
        gender: (gender || undefined) as "male" | "female" | "other" | undefined,
        address: {
          line1: addressLine1 || undefined,
          city: addressCity || undefined,
          state: addressState || undefined,
          pincode: addressPincode || undefined,
        },
      },
      {
        onSuccess: () => toast.success("Profile updated"),
        onError: (err) => toast.error(errorMessage(err, "Couldn't update profile. Please try again.")),
      }
    );
  };

  // --- Email change flow ---
  const [emailEditing, setEmailEditing] = useState(false);
  const [newEmail, setNewEmail] = useState("");
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [emailOtp, setEmailOtp] = useState("");
  const sendEmailOtp = useMutation({
    mutationFn: () => authApi.sendOtp({ emailOrPhone: newEmail, purpose: "update_email" }),
    onSuccess: () => setEmailOtpSent(true),
    onError: (err) => toast.error(errorMessage(err, "Couldn't send OTP")),
  });
  const confirmEmailChange = useMutation({
    mutationFn: () => usersApi.updateEmail({ newEmail, otp: emailOtp }),
    onSuccess: (updated) => {
      queryClient.setQueryData(["users", "profile"], updated);
      toast.success("Email updated");
      setEmailEditing(false);
      setEmailOtpSent(false);
      setNewEmail("");
      setEmailOtp("");
    },
    onError: (err) => toast.error(errorMessage(err, "Couldn't verify OTP")),
  });

  // --- Phone change flow ---
  const [phoneEditing, setPhoneEditing] = useState(false);
  const [newPhoneDigits, setNewPhoneDigits] = useState("");
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [phoneOtp, setPhoneOtp] = useState("");
  const newPhoneFull = `+91${newPhoneDigits}`;
  const sendPhoneOtp = useMutation({
    mutationFn: () => authApi.sendOtp({ emailOrPhone: newPhoneFull, purpose: "update_phone" }),
    onSuccess: () => setPhoneOtpSent(true),
    onError: (err) => toast.error(errorMessage(err, "Couldn't send OTP")),
  });
  const confirmPhoneChange = useMutation({
    mutationFn: () => usersApi.updatePhone({ newPhone: newPhoneFull, otp: phoneOtp }),
    onSuccess: (updated) => {
      queryClient.setQueryData(["users", "profile"], updated);
      toast.success("Phone number updated");
      setPhoneEditing(false);
      setPhoneOtpSent(false);
      setNewPhoneDigits("");
      setPhoneOtp("");
    },
    onError: (err) => toast.error(errorMessage(err, "Couldn't verify OTP")),
  });

  const resetEmailFlow = () => {
    setEmailEditing(false);
    setEmailOtpSent(false);
    setNewEmail("");
    setEmailOtp("");
  };
  const resetPhoneFlow = () => {
    setPhoneEditing(false);
    setPhoneOtpSent(false);
    setNewPhoneDigits("");
    setPhoneOtp("");
  };

  return (
    <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
      <h3 className="mb-1 text-base font-semibold text-foreground">Personal Information</h3>
      <p className="mb-5 text-[13px] text-muted-foreground">
        This information is used across your bookings and reports.
      </p>

      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary font-heading text-xl font-bold text-white">
          {fullName
            .split(" ")
            .filter(Boolean)
            .map((p) => p[0])
            .join("")
            .toUpperCase()}
        </div>
        <Button
          type="button"
          variant="outline"
          className="rounded-[9px]"
          onClick={() => toast.success("Photo updated")}
        >
          Change Photo
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="fullName">Full Name</Label>
          <Input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} className="h-11 rounded-[9px]" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="dob">Date of Birth</Label>
          <Input
            id="dob"
            type="date"
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
            className="h-11 rounded-[9px]"
          />
        </div>

        <ContactChangeSection
          label="Email"
          currentValue={user?.email ?? ""}
          verified={user?.isEmailVerified ?? false}
          editing={emailEditing}
          onStartEdit={() => setEmailEditing(true)}
          onCancel={resetEmailFlow}
          newValue={newEmail}
          onNewValueChange={setNewEmail}
          isValidFormat={/^\S+@\S+\.\S+$/.test(newEmail)}
          otpSent={emailOtpSent}
          otp={emailOtp}
          onOtpChange={setEmailOtp}
          onSendOtp={() => sendEmailOtp.mutate()}
          onConfirm={() => confirmEmailChange.mutate()}
          isSending={sendEmailOtp.isPending}
          isConfirming={confirmEmailChange.isPending}
        />

        <ContactChangeSection
          label="Phone"
          currentValue={user?.phone ?? ""}
          verified={user?.isPhoneVerified ?? false}
          editing={phoneEditing}
          onStartEdit={() => setPhoneEditing(true)}
          onCancel={resetPhoneFlow}
          newValue={newPhoneDigits}
          onNewValueChange={(v) => setNewPhoneDigits(v.replace(/\D/g, "").slice(0, 10))}
          isValidFormat={indianPhoneRegex.test(newPhoneDigits)}
          otpSent={phoneOtpSent}
          otp={phoneOtp}
          onOtpChange={setPhoneOtp}
          onSendOtp={() => sendPhoneOtp.mutate()}
          onConfirm={() => confirmPhoneChange.mutate()}
          isSending={sendPhoneOtp.isPending}
          isConfirming={confirmPhoneChange.isPending}
          inputPrefix="+91"
        />

        <div className="space-y-1.5">
          <Label htmlFor="gender">Gender</Label>
          <Select value={gender} onValueChange={setGender}>
            <SelectTrigger id="gender" className="h-11 rounded-[9px]">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              {GENDER_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="pincode">Pincode</Label>
          <Input
            id="pincode"
            value={addressPincode}
            onChange={(e) => setAddressPincode(e.target.value.replace(/\D/g, "").slice(0, 6))}
            className="h-11 rounded-[9px]"
          />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="line1">Address</Label>
          <Input
            id="line1"
            value={addressLine1}
            onChange={(e) => setAddressLine1(e.target.value)}
            className="h-11 rounded-[9px]"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="city">City</Label>
          <Input id="city" value={addressCity} onChange={(e) => setAddressCity(e.target.value)} className="h-11 rounded-[9px]" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="state">State</Label>
          <Input id="state" value={addressState} onChange={(e) => setAddressState(e.target.value)} className="h-11 rounded-[9px]" />
        </div>
      </div>

      <Button className="mt-5 rounded-[10px]" onClick={handleSave} disabled={updateProfile.isPending}>
        {updateProfile.isPending ? "Saving…" : "Save Changes"}
      </Button>
    </div>
  );
}
