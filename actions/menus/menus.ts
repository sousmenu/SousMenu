"use server";

import { getDatabase } from "@/lib/mongodb";
import { ensureRestaurantAccess } from "@/services/auth/auth";
import { Menu } from "@/utils/types";
import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";

export async function createMenu(
  menu: Omit<Menu, "_id" | "restaurantId">,
  restaurantId: string,
) {
  try {
    const user = await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();
    await db.collection("menus").insertOne({
      ...menu,
      restaurantId: new ObjectId(restaurantId),
      createdAt: new Date(),
    });

    revalidatePath(`/dashboard/restaurants/${restaurantId}/menus`);
    return { success: true };
  } catch (error: any) {
    console.error("Create error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function updateMenu(
  id: string,
  menu: Omit<Menu, "_id" | "restaurantId">,
  restaurantId: string,
) {
  try {
    const user = await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();
    await db.collection("menus").updateOne(
      { _id: new ObjectId(id), restaurantId: new ObjectId(restaurantId) },
      {
        $set: {
          ...menu,
          updatedAt: new Date(),
        },
      },
    );

    revalidatePath(`/dashboard/restaurants/${restaurantId}/menus`);
    return { success: true };
  } catch (error: any) {
    console.error("Update error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function deleteMenu(id: string, restaurantId: string) {
  try {
    await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();
    await db.collection("menus").deleteOne({
      _id: new ObjectId(id),
      restaurantId: new ObjectId(restaurantId),
    });

    revalidatePath(`/dashboard/restaurants/${restaurantId}/menus`);
    return { success: true };
  } catch (error: any) {
    console.error("Delete error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}
