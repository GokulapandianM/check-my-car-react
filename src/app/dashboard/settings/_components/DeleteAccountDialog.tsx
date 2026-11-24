"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface DeleteAccountDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isDeleting: boolean;
  errorMessage?: string;
  onConfirm: (password: string, reason: string) => void;
}

// DELETE /users/profile bcrypt-verifies the current password server-side,
// so this needs real password + reason inputs — the generic ConfirmDialog
// has no fields and can't satisfy that request body.
export function DeleteAccountDialog({
  open,
  onOpenChange,
  isDeleting,
  errorMessage,
  onConfirm,
}: DeleteAccountDialogProps) {
  const [password, setPassword] = useState("");
  const [reason, setReason] = useState("");

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      setPassword("");
      setReason("");
    }
    onOpenChange(next);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Delete your account?</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">
          This permanently deletes your account, bookings, and reports. This action cannot be undone.
        </p>
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="deletePassword">Confirm your password</Label>
            <Input
              id="deletePassword"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11 rounded-[9px]"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="deleteReason">Reason (optional)</Label>
            <Textarea
              id="deleteReason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Tell us why you're leaving"
              className="min-h-[70px] rounded-[10px]"
            />
          </div>
          {errorMessage && <p className="text-xs font-medium text-destructive">{errorMessage}</p>}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => handleOpenChange(false)} disabled={isDeleting}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={() => onConfirm(password, reason)}
            disabled={isDeleting || password.length === 0}
          >
            {isDeleting ? "Deleting…" : "Delete My Account"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
