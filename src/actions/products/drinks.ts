"use server";

import { getDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";
import { ensureRestaurantAccess } from "@/features/auth/services";
import { Drink } from "@/types/models";
import { DrinkDocument, MenuDocument } from "@/types/documents";
import {
  mapDrinkModelToDocument,
  mapDrinkModelToUpdate,
} from "@/utils/mappers";

export async function createDrink(
  drink: Omit<
    Drink,
    "_id" | "restaurantId" | "type" | "status" | "createdAt" | "updatedAt"
  >,
  restaurantId: string,
) {
  try {
    await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();
    const document = mapDrinkModelToDocument(drink, restaurantId);

    await db.collection<DrinkDocument>("products").insertOne(document);

    revalidatePath(`/dashboard/restaurants/${restaurantId}/drinks`);
    return { success: true };
  } catch (error: any) {
    console.error("Create drink error:", error);
    return { success: false, error: error.message };
  }
}

export async function updateDrink(
  id: string,
  drink: Omit<
    Drink,
    "_id" | "restaurantId" | "type" | "createdAt" | "updatedAt"
  >,
  restaurantId: string,
) {
  try {
    await ensureRestaurantAccess(restaurantId);

    if (!ObjectId.isValid(id)) return { success: false, error: "Invalid id" };

    const db = await getDatabase();
    const update = mapDrinkModelToUpdate(drink);

    await db.collection<DrinkDocument>("products").updateOne(
      {
        _id: new ObjectId(id),
        restaurantId: new ObjectId(restaurantId),
        type: "drink",
      },
      { $set: update },
    );

    revalidatePath(`/dashboard/restaurants/${restaurantId}/drinks`);
    return { success: true };
  } catch (error: any) {
    console.error("Update drink error:", error);
    return { success: false, error: error.message };
  }
}

export async function deleteDrink(id: string, restaurantId: string) {
  try {
    await ensureRestaurantAccess(restaurantId);

    if (!ObjectId.isValid(id)) return { success: false, error: "Invalid id" };

    const db = await getDatabase();
    await db.collection<DrinkDocument>("products").deleteOne({
      _id: new ObjectId(id),
      restaurantId: new ObjectId(restaurantId),
      type: "drink",
    });

    // Remove drink from menu's product
    await db
      .collection<MenuDocument>("menus")
      .updateMany(
        { restaurantId: new ObjectId(restaurantId) },
        { $pull: { products: new ObjectId(id) } },
      );

    revalidatePath(`/dashboard/restaurants/${restaurantId}/drinks`);
    return { success: true };
  } catch (error: any) {
    console.error("Delete drink error:", error);
    return { success: false, error: error.message };
  }
}
