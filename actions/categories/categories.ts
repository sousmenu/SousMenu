"use server";

import { getDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";
import { ensureRestaurantAccess } from "@/services/auth/auth";
import { Category } from "@/utils/types";

export async function createCategory(
  category: Omit<Category, "_id" | "restaurantId" | "type">,
  restaurantId: string,
) {
  try {
    const user = await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();
    await db.collection("categories").insertOne({
      ...category,
      restaurantId: new ObjectId(restaurantId),
      createdAt: new Date(),
    });

    revalidatePath(`/dashboard/restaurants/${restaurantId}/categories`);
    return { success: true };
  } catch (error: any) {
    console.error("Create error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function updateCategory(
  id: string,
  category: Omit<Category, "_id" | "restaurantId" | "type">,
  restaurantId: string,
) {
  try {
    const user = await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();
    await db.collection("categories").updateOne(
      {
        _id: new ObjectId(id),
        restaurantId: new ObjectId(restaurantId),
      },
      {
        $set: {
          ...category,
          updatedAt: new Date(),
        },
      },
    );

    revalidatePath(`/dashboard/restaurants/${restaurantId}/categories`);
    return { success: true };
  } catch (error: any) {
    console.error("Update error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function deleteCategory(
  id: string,
  restaurantId: string,
  type: "dish" | "drink" | "ingredient",
) {
  try {
    await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();
    await db.collection("categories").deleteOne({
      _id: new ObjectId(id),
      restaurantId: new ObjectId(restaurantId),
      type: type,
    });

    revalidatePath(`/dashboard/restaurants/${restaurantId}/categories`);
    return { success: true };
  } catch (error: any) {
    console.error("Delete error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}
