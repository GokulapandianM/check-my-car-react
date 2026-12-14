"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { LogIn, Lock, Mail } from "lucide-react";
import { loginSchema, type LoginFormValues } from "@/lib/validations/auth";
import { useAuth } from "@/lib/hooks/useAuth";
import type { ApiError } from "@/types/api.types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, isLoading } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { emailOrPhone: "", password: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await login(values);
      router.push(searchParams.get("redirect") || "/dashboard");
    } catch (err) {
      toast.error((err as ApiError)?.message || "Invalid email/phone or password");
    }
  });

  return (
    <Card className="rounded-[18px] border-border/60 shadow-xl shadow-black/[0.04]">
      <CardHeader className="items-center pb-2 pt-8 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-[14px] bg-primary/10 text-primary">
          <LogIn className="h-5 w-5" />
        </div>
        <CardTitle className="font-heading text-xl">Log in</CardTitle>
        <p className="text-sm text-muted-foreground">Welcome back — enter your details to continue</p>
      </CardHeader>
      <CardContent className="pb-8 pt-4">
        <form className="space-y-4" onSubmit={onSubmit} noValidate>
          <div className="space-y-1.5">
            <Label htmlFor="emailOrPhone">Email or phone</Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="emailOrPhone"
                placeholder="you@example.com"
                className="h-11 rounded-[12px] pl-9"
                {...register("emailOrPhone")}
              />
            </div>
            {errors.emailOrPhone && (
              <p className="text-sm font-medium text-destructive">
                {errors.emailOrPhone.message}
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                className="h-11 rounded-[12px] pl-9"
                {...register("password")}
              />
            </div>
            {errors.password && (
              <p className="text-sm font-medium text-destructive">{errors.password.message}</p>
            )}
          </div>
          <Button
            type="submit"
            className="h-11 w-full rounded-[10px] shadow-[0_8px_20px_-6px_hsl(var(--primary)/0.5)] disabled:shadow-none"
            disabled={isLoading}
          >
            {isLoading ? "Logging in…" : "Log in"}
          </Button>
        </form>
        <p className="mt-5 border-t border-border/60 pt-5 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="/auth/register" className="font-medium text-primary hover:underline">
            Register
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
