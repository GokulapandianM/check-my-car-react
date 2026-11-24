import { z } from "zod";
import { indianPhoneRegex } from "./booking";

// Mirrors the backend's actual RegisterDto validation (PASSWORD_REGEX /
// PHONE_REGEX in check-my-car-api) so client-side errors match what the
// server would reject anyway.
const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/(?=.*[A-Z])/, "Password must contain at least one uppercase letter")
  .regex(/(?=.*\d)/, "Password must contain at least one number");

export const loginSchema = z.object({
  emailOrPhone: z.string().min(1, "Enter your email or phone number"),
  password: z.string().min(1, "Enter your password"),
});
export type LoginFormValues = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  fullName: z.string().min(2, "Enter your full name").max(100),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().regex(indianPhoneRegex, "Enter a valid 10-digit Indian mobile number"),
  password: passwordSchema,
});
export type RegisterFormValues = z.infer<typeof registerSchema>;
