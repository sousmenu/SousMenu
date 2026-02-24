"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function signUp(name: string, email: string, password: string) {
  try {
    await auth.api.signUpEmail({
      body: { email, password, name },
    });

    redirect("/dashboard/restaurants");
  } catch (error: any) {
    console.error("SIGN_UP_ERROR:", error);

    return {
      success: false,
      error:
        error?.message ||
        "Si è verificato un erroe durante la registrazione. Riprova.",
    };
  }
}

export async function signIn(email: string, password: string) {
  try {
    await auth.api.signInEmail({
      body: { email, password },
    });

    redirect("/dashboard/restaurants");
  } catch (error: any) {
    console.error("SIGN_IN_ERROR:", error);

    return {
      success: false,
      error: error?.message || "Email o password non validi.",
    };
  }
}

export async function signOut() {
  try {
    await auth.api.signOut({
      headers: await headers(),
    });

    redirect("/");
  } catch (error: any) {
    console.error("SIGN_OUT_ERROR:", error);

    return {
      success: false,
      error: "Errore durante il logout. Riprova.",
    };
  }
}

export async function updatePassword(oldPassword: string, newPassword: string) {
  try {
    await auth.api.changePassword({
      body: {
        newPassword,
        currentPassword: oldPassword,
        revokeOtherSessions: true,
      },
      headers: await headers(),
    });

    return { success: true };
  } catch (error: any) {
    console.error("UPDATE_PASSWORD_ERROR:", error);

    return {
      success: false,
      error:
        error?.message ||
        "Impossibile aggiornare la password. Verifica quella attuale.",
    };
  }
}
