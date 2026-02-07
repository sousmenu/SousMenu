"use server";

import { getDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { Dish } from "@/utils/types";
import { revalidatePath } from "next/cache";
import { ensureRestaurantAccess } from "@/services/auth/auth";

export async function createDish(
  dish: Omit<Dish, "_id" | "restaurantId" | "type">,
  restaurantId: string,
) {
  try {
    const user = await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();
    await db.collection("products").insertOne({
      ...dish,
      prices: dish.prices.map((price) => ({
        label: price.label,
        value: Number(price.value),
      })),
      restaurantId: new ObjectId(restaurantId),
      createdAt: new Date(),
      type: "dish",
    });

    revalidatePath(`/dashboard/restaurants/${restaurantId}/dishes`);
    return { success: true };
  } catch (error: any) {
    console.error("Create error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function updateDish(
  id: string,
  dish: Omit<Dish, "_id" | "restaurantId" | "type">,
  restaurantId: string,
) {
  try {
    const user = await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();
    await db.collection("products").updateOne(
      {
        _id: new ObjectId(id),
        restaurantId: new ObjectId(restaurantId),
        type: "dish",
      },
      {
        $set: {
          ...dish,
          prices: dish.prices.map((price) => ({
            label: price.label,
            value: Number(price.value),
          })),
          updatedAt: new Date(),
        },
      },
    );

    revalidatePath(`/dashboard/restaurants/${restaurantId}/dishes`);
    return { success: true };
  } catch (error: any) {
    console.error("Update error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function deleteDish(id: string, restaurantId: string) {
  try {
    await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();
    await db.collection("products").deleteOne({
      _id: new ObjectId(id),
      restaurantId: new ObjectId(restaurantId),
      type: "dish",
    });

    revalidatePath(`/dashboard/restaurants/${restaurantId}/dishes`);
    return { success: true };
  } catch (error: any) {
    console.error("Delete error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}
