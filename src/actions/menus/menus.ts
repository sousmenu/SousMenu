"use server";

import { getDatabase } from "@/lib/mongodb";
import { ensureRestaurantAccess } from "@/features/auth/services";
import { MenuDocument, RestaurantDocument } from "@/types/documents";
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
    const result = await db
      .collection<MenuDocument>("menus")
      .insertOne(menuDocument);

    // Add menu to the restaurant
    await db
      .collection<RestaurantDocument>("restaurants")
      .updateOne(
        { _id: new ObjectId(restaurantId) },
        { $push: { menusOrder: result.insertedId } },
      );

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
  menu: Omit<Menu, "_id" | "restaurantId" | "createdAt" | "updatedAt">,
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

    await db.collection<MenuDocument>("menus").deleteOne({
      _id: new ObjectId(id),
      restaurantId: new ObjectId(restaurantId),
    });

    await db
      .collection<RestaurantDocument>("restaurants")
      .updateOne(
        { _id: new ObjectId(restaurantId) },
        { $pull: { menusOrder: new ObjectId(id) } },
      );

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

export async function reorderMenus(
  restaurantId: string,
  orderedMenus: string[],
) {
  try {
    await ensureRestaurantAccess(restaurantId);

    if (!ObjectId.isValid(restaurantId)) {
      return { success: false, error: "Invalid id" };
    }

    const db = await getDatabase();

    await db.collection<RestaurantDocument>("restaurants").updateOne(
      { _id: new ObjectId(restaurantId) },
      {
        $set: {
          menusOrder: orderedMenus.map((id) => new ObjectId(id)),
          updatedAt: new Date(),
        },
      },
    );

    revalidatePath(`/dashboard/restaurants/${restaurantId}/menus`);
    return { success: true };
  } catch (error: any) {
    console.error("Reorder error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}
