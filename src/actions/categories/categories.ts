"use server";

import { getDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";
import { ensureRestaurantAccess } from "@/features/auth/services";
import { Category, CategoryType } from "@/types/models";
import { CategoryDocument } from "@/types/documents";
import {
  mapCategoryModelToDocument,
  mapCategoryModelToUpdate,
} from "@/utils/mappers";

export async function createCategory(
  category: Omit<Category, "_id" | "restaurantId" | "createdAt" | "updatedAt">,
  restaurantId: string,
  type: CategoryType,
) {
  try {
    await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();

    const document = mapCategoryModelToDocument(category, restaurantId, type);

    await db.collection<CategoryDocument>("categories").insertOne(document);

    revalidatePath(`/dashboard/restaurants/${restaurantId}/categories`);
    return { success: true };
  } catch (error: any) {
    console.error("Create category error:", error);
    return { success: false, error: error.message };
  }
}

export async function updateCategory(
  id: string,
  category: Omit<
    Category,
    "_id" | "restaurantId" | "type" | "createdAt" | "updatedAt"
  >,
  restaurantId: string,
) {
  try {
    await ensureRestaurantAccess(restaurantId);

    if (!ObjectId.isValid(id)) {
      return { success: false, error: "Invalid category id" };
    }

    const db = await getDatabase();
    const update = mapCategoryModelToUpdate(category);

    await db.collection<CategoryDocument>("categories").updateOne(
      {
        _id: new ObjectId(id),
        restaurantId: new ObjectId(restaurantId),
      },
      { $set: update },
    );

    revalidatePath(`/dashboard/restaurants/${restaurantId}/categories`);
    return { success: true };
  } catch (error: any) {
    console.error("Update category error:", error);
    return { success: false, error: error.message };
  }
}

export async function deleteCategory(
  id: string,
  restaurantId: string,
  type: CategoryType,
) {
  try {
    await ensureRestaurantAccess(restaurantId);

    if (!ObjectId.isValid(id)) {
      return { success: false, error: "Invalid category id" };
    }

    const db = await getDatabase();

    await db.collection<CategoryDocument>("categories").deleteOne({
      _id: new ObjectId(id),
      restaurantId: new ObjectId(restaurantId),
      type,
    });

    revalidatePath(`/dashboard/restaurants/${restaurantId}/categories`);
    return { success: true };
  } catch (error: any) {
    console.error("Delete category error:", error);
    return { success: false, error: error.message };
  }
}
