"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AdminLoginSchema } from "@/lib/definitions";

export type AdminAuthState = {
  error?: string;
};

const ADMIN_USERNAME = process.env.ADMIN_USERNAME ?? "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "ibdms@admin2026";

export async function adminLoginAction(
  _prev: AdminAuthState,
  formData: FormData
): Promise<AdminAuthState> {
  const raw = {
    username: formData.get("username"),
    password: formData.get("password"),
  };

  const parsed = AdminLoginSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: "Invalid credentials format." };
  }

  if (
    parsed.data.username !== ADMIN_USERNAME ||
    parsed.data.password !== ADMIN_PASSWORD
  ) {
    await new Promise((r) => setTimeout(r, 800));
    return { error: "Invalid administrator credentials." };
  }

  const cookieStore = await cookies();
  cookieStore.set("ibdms_admin_token", "admin_authenticated", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 8,
    path: "/",
  });

  redirect("/admin/dashboard");
}

export async function adminLogoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("ibdms_admin_token");
  redirect("/admin/login");
}
