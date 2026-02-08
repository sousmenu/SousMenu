"use server";

import { getDatabase } from "@/lib/mongodb";
import { ensureRestaurantAccess } from "@/services/auth/auth";
import { MenuDocument } from "@/types/documents";
import { mapMenuModelToDocument, mapMenuModelToUpdate } from "@/utils/mappers";
import { Menu } from "@/types/models";
import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";

export async function createMenu(
  menu: Omit<
    Menu,
    "_id" | "restaurantId" | "status" | "createdAt" | "updatedAt"
  >,
  restaurantId: string,
) {
  try {
    await ensureRestaurantAccess(restaurantId);

    const menuDocument = mapMenuModelToDocument(menu, restaurantId);

    const db = await getDatabase();
    await db.collection<MenuDocument>("menus").insertOne(menuDocument);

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
  menu: Omit<
    Menu,
    "_id" | "restaurantId" | "status" | "createdAt" | "updatedAt"
  >,
  restaurantId: string,
) {
  try {
    await ensureRestaurantAccess(restaurantId);

    if (!ObjectId.isValid(id) || !ObjectId.isValid(restaurantId)) {
      return { success: false, error: "Invalid id" };
    }

    const update = mapMenuModelToUpdate(menu);

    const db = await getDatabase();
    await db.collection<MenuDocument>("menus").updateOne(
      {
        _id: new ObjectId(id),
        restaurantId: new ObjectId(restaurantId),
      },
      {
        $set: update,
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

    if (!ObjectId.isValid(id) || !ObjectId.isValid(restaurantId)) {
      return { success: false, error: "Invalid id" };
    }

    const db = await getDatabase();

    const result = await db.collection<MenuDocument>("menus").deleteOne({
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
