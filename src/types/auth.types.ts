export type UserRole = "customer" | "inspector" | "admin" | "super_admin";

// Returned by POST /auth/register, POST /auth/login, GET /auth/me.
export interface AuthUser {
  id: string;
  email: string;
  phone: string;
  fullName: string;
  role: UserRole;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  isActive: boolean;
  avatarUrl?: string;
  lastLoginAt: string | null;
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  user: AuthUser;
  tokens: AuthTokens;
}

export interface LoginRequest {
  emailOrPhone: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  phone: string;
  password: string;
  fullName: string;
}

export interface RefreshResponse {
  accessToken: string;
}

// GET /users/profile — the fuller profile, distinct from the lighter
// AuthUser returned at login/register.
export interface UserAddress {
  line1?: string;
  line2?: string;
  city?: string;
  state?: string;
  pincode?: string;
}

export interface NotificationPreferences {
  emailEnabled: boolean;
  smsEnabled: boolean;
  whatsappEnabled: boolean;
  pushEnabled: boolean;
  marketingEmails: boolean;
}

export interface UserProfile {
  id: string;
  email: string;
  phone: string;
  fullName: string;
  role: UserRole;
  isActive: boolean;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  lastLoginAt: string | null;
  dateOfBirth?: string;
  gender?: "male" | "female" | "other";
  alternatePhone?: string;
  avatarUrl?: string;
  address: UserAddress;
  notificationPreferences: NotificationPreferences;
  createdAt: string;
  stats: {
    totalBookings: number;
    totalReports: number;
    memberSince: string;
  };
}

export interface UpdateProfileRequest {
  fullName?: string;
  avatarUrl?: string;
  dateOfBirth?: string;
  gender?: "male" | "female" | "other";
  alternatePhone?: string;
  address?: UserAddress;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export interface UpdateEmailRequest {
  newEmail: string;
  otp: string;
}

export interface UpdatePhoneRequest {
  newPhone: string;
  otp: string;
}

export interface DeleteAccountRequest {
  password: string;
  reason: string;
}

export type OtpPurpose =
  | "login"
  | "register"
  | "reset_password"
  | "verify"
  | "update_email"
  | "update_phone";

export interface SendOtpRequest {
  emailOrPhone: string;
  purpose: OtpPurpose;
}

