"use server";

import { getDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { IngredientDocument } from "@/types/documents";
import { revalidatePath } from "next/cache";
import { ensureRestaurantAccess } from "@/services/auth/auth";
import { Ingredient } from "@/types/models";
import {
  mapIngredientModelToDocument,
  mapIngredientModelToUpdate,
} from "@/utils/mappers";

export async function createIngredient(
  ingredient: Omit<
    Ingredient,
    "_id" | "restaurantId" | "createdAt" | "updatedAt"
  >,
  restaurantId: string,
) {
  try {
    await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();

    const ingredientDocument = mapIngredientModelToDocument(
      ingredient,
      restaurantId,
    );

    await db
      .collection<IngredientDocument>("ingredients")
      .insertOne(ingredientDocument);

    revalidatePath(`/dashboard/restaurants/${restaurantId}/ingredients`);
    return { success: true };
  } catch (error: any) {
    console.error("Create error:", error);
    return { success: false, error: error.message };
  }
}

export async function updateIngredient(
  id: string,
  ingredient: Omit<
    Ingredient,
    "_id" | "restaurantId" | "createdAt" | "updatedAt"
  >,
  restaurantId: string,
) {
  try {
    await ensureRestaurantAccess(restaurantId);

    if (!ObjectId.isValid(id)) {
      return { success: false, error: "Invalid id" };
    }

    const db = await getDatabase();

    const update = mapIngredientModelToUpdate(ingredient);

    await db.collection<IngredientDocument>("ingredients").updateOne(
      {
        _id: new ObjectId(id),
        restaurantId: new ObjectId(restaurantId),
      },
      { $set: update },
    );

    revalidatePath(`/dashboard/restaurants/${restaurantId}/ingredients`);
    return { success: true };
  } catch (error: any) {
    console.error("Update error:", error);
    return { success: false, error: error.message };
  }
}

export async function deleteIngredient(id: string, restaurantId: string) {
  try {
    await ensureRestaurantAccess(restaurantId);

    if (!ObjectId.isValid(id)) {
      return { success: false, error: "Invalid id" };
    }

    const db = await getDatabase();

    const result = await db
      .collection<IngredientDocument>("ingredients")
      .deleteOne({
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
