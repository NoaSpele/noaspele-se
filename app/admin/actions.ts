"use server";

import { redirect } from "next/navigation";
import { getSafeAdminRedirect } from "@/lib/admin-redirect";
import { clearSessionCookie, setSessionCookie, verifyPassword } from "@/lib/auth";

export type LoginState = {
  error?: string;
};

export async function loginAction(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const password = formData.get("password");

  if (typeof password !== "string" || !password) {
    return { error: "Password is required." };
  }

  if (!verifyPassword(password)) {
    return { error: "Invalid password." };
  }

  await setSessionCookie();

  const from = formData.get("from");
  redirect(
    getSafeAdminRedirect(typeof from === "string" ? from : null),
  );
}

export async function logoutAction(): Promise<void> {
  await clearSessionCookie();
  redirect("/login");
}
