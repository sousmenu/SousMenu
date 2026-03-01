"use server";

import { getDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";
import { ensureRestaurantAccess } from "@/features/auth/services";
import { Dish } from "@/types/models";
import { DishDocument, MenuDocument } from "@/types/documents";
import { mapDishModelToDocument, mapDishModelToUpdate } from "@/utils/mappers";

export async function createDish(
  dish: Omit<
    Dish,
    "_id" | "restaurantId" | "status" | "type" | "createdAt" | "updatedAt"
  >,
  restaurantId: string,
) {
  try {
    await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();
    const document = mapDishModelToDocument(dish, restaurantId);

    await db.collection<DishDocument>("products").insertOne(document);

    revalidatePath(`/dashboard/restaurants/${restaurantId}/dishes`);
    return { success: true };
  } catch (error: any) {
    console.error("Create dish error:", error);
    return { success: false, error: error.message };
  }
}

export async function updateDish(
  id: string,
  dish: Omit<Dish, "_id" | "restaurantId" | "type" | "createdAt" | "updatedAt">,
  restaurantId: string,
) {
  try {
    await ensureRestaurantAccess(restaurantId);

    if (!ObjectId.isValid(id)) return { success: false, error: "Invalid id" };

    const db = await getDatabase();
    const update = mapDishModelToUpdate(dish);

    await db.collection<DishDocument>("products").updateOne(
      {
        _id: new ObjectId(id),
        restaurantId: new ObjectId(restaurantId),
        type: "dish",
      },
      { $set: update },
    );

    revalidatePath(`/dashboard/restaurants/${restaurantId}/dishes`);
    return { success: true };
  } catch (error: any) {
    console.error("Update dish error:", error);
    return { success: false, error: error.message };
  }
}

export async function deleteDish(id: string, restaurantId: string) {
  try {
    await ensureRestaurantAccess(restaurantId);

    if (!ObjectId.isValid(id)) return { success: false, error: "Invalid id" };

    const db = await getDatabase();
    await db.collection<DishDocument>("products").deleteOne({
      _id: new ObjectId(id),
      restaurantId: new ObjectId(restaurantId),
      type: "dish",
    });

    // Remove dish from menus's products
    await db
      .collection<MenuDocument>("menus")
      .updateMany(
        { restaurantId: new ObjectId(restaurantId) },
        { $pull: { products: new ObjectId(id) } },
      );

    revalidatePath(`/dashboard/restaurants/${restaurantId}/dishes`);
    return { success: true };
  } catch (error: any) {
    console.error("Delete dish error:", error);
    return { success: false, error: error.message };
  }
}
