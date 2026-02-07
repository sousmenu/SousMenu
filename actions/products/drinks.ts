"use server";

import { getDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";
import { ensureRestaurantAccess } from "@/services/auth/auth";
import { Drink } from "@/utils/types";

export async function createDrink(
  drink: Omit<Drink, "_id" | "restaurantId" | "type">,
  restaurantId: string,
) {
  try {
    const user = await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();
    await db.collection("products").insertOne({
      ...drink,
      prices: drink.prices.map((price) => ({
        label: price.label,
        value: Number(price.value),
      })),
      restaurantId: new ObjectId(restaurantId),
      createdAt: new Date(),
      type: "drink",
    });

    revalidatePath(`/dashboard/restaurants/${restaurantId}/drinks`);
    return { success: true };
  } catch (error: any) {
    console.error("Create error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function updateDrink(
  id: string,
  drink: Omit<Drink, "_id" | "restaurantId" | "type">,
  restaurantId: string,
) {
  try {
    const user = await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();
    await db.collection("products").updateOne(
      {
        _id: new ObjectId(id),
        restaurantId: new ObjectId(restaurantId),
        type: "drink",
      },
      {
        $set: {
          ...drink,
          prices: drink.prices.map((price) => ({
            label: price.label,
            value: Number(price.value),
          })),
          updatedAt: new Date(),
        },
      },
    );

    revalidatePath(`/dashboard/restaurants/${restaurantId}/drinks`);
    return { success: true };
  } catch (error: any) {
    console.error("Update error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function deleteDrink(id: string, restaurantId: string) {
  try {
    await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();
    await db.collection("products").deleteOne({
      _id: new ObjectId(id),
      restaurantId: new ObjectId(restaurantId),
      type: "drink",
    });

    revalidatePath(`/dashboard/restaurants/${restaurantId}/drinks`);
    return { success: true };
  } catch (error: any) {
    console.error("Delete error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}
