"use server";

import { getDatabase } from "@/lib/mongodb";
import { Restaurant } from "@/utils/types";
import { revalidatePath } from "next/cache";

export async function createRestaurants(restaurant: Omit<Restaurant, "_id">) {
  try {
    const db = await getDatabase();
    await db
      .collection("restaurants")
      .insertOne({ ...restaurant, createdAt: new Date() });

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
