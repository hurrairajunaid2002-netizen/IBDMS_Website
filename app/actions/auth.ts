"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SignupSchema, LoginSchema } from "@/lib/definitions";

const API_BASE = process.env.FASTAPI_BASE_URL ?? "http://localhost:8000";

export type AuthState = {
  error?: string;
  fieldErrors?: Record<string, string[]>;
};

export async function signupAction(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const raw = {
    fullName: formData.get("fullName"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    bloodGroup: formData.get("bloodGroup"),
    password: formData.get("password"),
  };

  const parsed = SignupSchema.safeParse(raw);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }

  try {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
      cache: "no-store",
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return { error: data.detail ?? "Registration failed. Please try again." };
    }

    const data = await res.json();
    const cookieStore = await cookies();
    cookieStore.set("ibdms_token", data.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });
  } catch {
    return { error: "Unable to reach the server. Please check your connection." };
  }

  redirect("/welcome");
}

export async function loginAction(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const raw = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const parsed = LoginSchema.safeParse(raw);
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  }

  try {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
      cache: "no-store",
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return { error: data.detail ?? "Invalid credentials. Please try again." };
    }

    const data = await res.json();
    const cookieStore = await cookies();
    cookieStore.set("ibdms_token", data.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });
  } catch {
    return { error: "Unable to reach the server. Please check your connection." };
  }

  redirect("/welcome");
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("ibdms_token");
  redirect("/login");
}
