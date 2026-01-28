"use server";

import { auth } from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";
import { Restaurant } from "@/utils/types";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

export async function createRestaurants(
  restaurant: Omit<
    Restaurant,
    "_id" | "allowedUsers" | "createdAt" | "updatedAt"
  >,
) {
  try {
    const db = await getDatabase();
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session)
      return {
        success: false,
        error: "Errore durante la creazione del ristorante",
      };

    await db.collection("restaurants").insertOne({
      ...restaurant,
      allowedUsers: [session.user.id],
      createdAt: new Date(),
    });

    revalidatePath("/dashboard/restaurants");
    return { success: true };
  } catch (error) {
    console.error("Errore durante la creazione del ristorante:", error);
    return {
      success: false,
      error: "Errore durante la creazione del ristorante",
    };
  }
}
