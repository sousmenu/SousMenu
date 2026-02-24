"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function signUp(name: string, email: string, password: string) {
  await auth.api.signUpEmail({ body: { email, password, name } });

  redirect("/dashboard/restaurants");
}

export async function signIn(email: string, password: string) {
  await auth.api.signInEmail({ body: { email, password } });

  redirect("/dashboard/restaurants");
}

export async function signOut() {
  await auth.api.signOut({ headers: await headers() });

  redirect("/");
}

export async function updatePassword(oldPassword: string, newPassword: string) {
  await auth.api.changePassword({
    body: {
      newPassword: newPassword,
      currentPassword: oldPassword,
      revokeOtherSessions: true,
    },
    headers: await headers(),
  });
}
