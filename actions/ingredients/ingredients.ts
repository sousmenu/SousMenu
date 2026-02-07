"use server";

import { getDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { Ingredient } from "@/utils/types";
import { revalidatePath } from "next/cache";
import { ensureRestaurantAccess } from "@/services/auth/auth";

export async function createIngredient(
  ingredient: Omit<Ingredient, "_id" | "restaurantId">,
  restaurantId: string,
) {
  try {
    const user = await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();
    await db.collection("ingredients").insertOne({
      ...ingredient,
      restaurantId: new ObjectId(restaurantId),
      createdAt: new Date(),
    });

    revalidatePath(`/dashboard/restaurants/${restaurantId}/ingredients`);
    return { success: true };
  } catch (error: any) {
    console.error("Create error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function updateIngredient(
  id: string,
  ingredient: Omit<Ingredient, "_id" | "restaurantId">,
  restaurantId: string,
) {
  try {
    const user = await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();
    await db.collection("ingredients").updateOne(
      {
        _id: new ObjectId(id),
        restaurantId: new ObjectId(restaurantId),
      },
      {
        $set: {
          ...ingredient,
          updatedAt: new Date(),
        },
      },
    );

    revalidatePath(`/dashboard/restaurants/${restaurantId}/ingredients`);
    return { success: true };
  } catch (error: any) {
    console.error("Update error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function deleteIngredient(id: string, restaurantId: string) {
  try {
    await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();
    await db.collection("ingredients").deleteOne({
      _id: new ObjectId(id),
      restaurantId: new ObjectId(restaurantId),
    });

    revalidatePath(`/dashboard/restaurants/${restaurantId}/ingredients`);
    return { success: true };
  } catch (error: any) {
    console.error("Delete error:", error);
    return { success: false, error: error.message };
  }
}
