"use server";

import { getDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { Dish, Service } from "@/utils/types";
import { revalidatePath } from "next/cache";
import { ensureRestaurantAccess } from "@/services/auth/auth";

export async function createService(
  service: Omit<Service, "_id" | "restaurantId" | "type">,
  restaurantId: string,
) {
  try {
    const user = await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();
    await db.collection("products").insertOne({
      ...service,
      price: Number(service.price),
      restaurantId: new ObjectId(restaurantId),
      createdAt: new Date(),
      type: "service",
    });

    revalidatePath(`/dashboard/restaurants/${restaurantId}/services`);
    return { success: true };
  } catch (error: any) {
    console.error("Create error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function updateService(
  id: string,
  service: Omit<Service, "_id" | "restaurantId" | "type">,
  restaurantId: string,
) {
  try {
    const user = await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();
    await db.collection("products").updateOne(
      {
        _id: new ObjectId(id),
        restaurantId: new ObjectId(restaurantId),
        type: "service",
      },
      {
        $set: {
          ...service,
          price: Number(service.price),
          updatedAt: new Date(),
        },
      },
    );

    revalidatePath(`/dashboard/restaurants/${restaurantId}/services`);
    return { success: true };
  } catch (error: any) {
    console.error("Update error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function deleteService(id: string, restaurantId: string) {
  try {
    await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();
    await db.collection("products").deleteOne({
      _id: new ObjectId(id),
      restaurantId: new ObjectId(restaurantId),
      type: "service",
    });

    revalidatePath(`/dashboard/restaurants/${restaurantId}/services`);
    return { success: true };
  } catch (error: any) {
    console.error("Delete error:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}
