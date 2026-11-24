"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useChangePasswordMutation } from "@/lib/hooks/useChangePasswordMutation";
import { cn } from "@/lib/utils/cn";

interface StrengthResult {
  score: 0 | 1 | 2 | 3;
  label: string;
  color: string;
}

function getPasswordStrength(password: string): StrengthResult {
  if (!password) return { score: 0, label: "", color: "transparent" };
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password) && /[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1) return { score: 1, label: "Weak", color: "#c9282f" };
  if (score === 2) return { score: 2, label: "Medium", color: "#b45309" };
  return { score: 3, label: "Strong", color: "#15803d" };
}

export function PasswordTab() {
  const changePassword = useChangePasswordMutation();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const strength = useMemo(() => getPasswordStrength(newPassword), [newPassword]);
  const mismatch = confirmPassword.length > 0 && confirmPassword !== newPassword;
  const canSubmit = currentPassword.length > 0 && newPassword.length >= 8 && !mismatch;

  const handleSubmit = () => {
    if (!canSubmit) return;
    // On success this logs the user out and redirects to login — the
    // backend revokes all sessions (including this one) on password
    // change, so there's no "stay on this page" success state to handle.
    changePassword.mutate({ currentPassword, newPassword });
  };

  return (
    <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
      <h3 className="mb-1 text-base font-semibold text-foreground">Change Password</h3>
      <p className="mb-5 text-[13px] text-muted-foreground">Use a strong password you don&apos;t use elsewhere.</p>

      <div className="max-w-sm space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="currentPassword">Current Password</Label>
          <Input
            id="currentPassword"
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="h-11 rounded-[9px]"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="newPassword">New Password</Label>
          <Input
            id="newPassword"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="h-11 rounded-[9px]"
          />
          {newPassword.length > 0 && (
            <div>
              <div className="mt-1.5 flex gap-1.5">
                {[1, 2, 3].map((step) => (
                  <div
                    key={step}
                    className="h-1.5 flex-1 rounded-full bg-gray-100"
                    style={{ background: step <= strength.score ? strength.color : undefined }}
                  />
                ))}
              </div>
              <span className="mt-1 text-xs font-semibold" style={{ color: strength.color }}>
                {strength.label}
              </span>
            </div>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="confirmPassword">Confirm New Password</Label>
          <Input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className={cn("h-11 rounded-[9px]", mismatch && "border-destructive")}
          />
          {mismatch && <p className="text-xs font-medium text-destructive">Passwords don&apos;t match</p>}
        </div>
      </div>

      <Button
        className="mt-5 rounded-[10px] bg-charcoal hover:bg-charcoal/90"
        onClick={handleSubmit}
        disabled={!canSubmit || changePassword.isPending}
      >
        {changePassword.isPending ? "Updating…" : "Update Password"}
      </Button>
    </div>
  );
}
