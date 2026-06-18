import { z } from "zod";

const bloodGroupValues = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;

export const SignupSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters").max(60, "Name too long").trim(),
  phone: z
    .string()
    .regex(/^03[0-9]{9}$/, "Enter a valid Pakistani mobile number (e.g. 03001234567)")
    .trim(),
  email: z
    .string()
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Enter a valid email address")
    .trim()
    .toLowerCase(),
  bloodGroup: z.enum(bloodGroupValues, "Select a valid blood group"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Must contain at least one uppercase letter")
    .regex(/[0-9]/, "Must contain at least one number"),
});

export const LoginSchema = z.object({
  email: z
    .string()
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Enter a valid email address")
    .trim()
    .toLowerCase(),
  password: z.string().min(1, "Password is required"),
});

export const AdminLoginSchema = z.object({
  username: z.string().min(1, "Username is required").trim(),
  password: z.string().min(1, "Password is required"),
});

export const OnboardingSchema = z.object({
  phone: z
    .string()
    .regex(/^03[0-9]{9}$/, "Enter a valid Pakistani mobile number (e.g. 03001234567)")
    .trim(),
  bloodGroup: z.enum(bloodGroupValues, "Select a valid blood group"),
});

export type SignupInput = z.infer<typeof SignupSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
export type AdminLoginInput = z.infer<typeof AdminLoginSchema>;
export type OnboardingInput = z.infer<typeof OnboardingSchema>;
