"use server";

import { getDatabase } from "@/lib/mongodb";
import { revalidatePath } from "next/cache";
import { ObjectId } from "mongodb";
import { ensureRestaurantAccess } from "@/features/auth/services";
import { Service } from "@/types/models";
import { MenuDocument, ServiceDocument } from "@/types/documents";
import {
  mapServiceModelToDocument,
  mapServiceModelToUpdate,
} from "@/utils/mappers";

export async function createService(
  service: Omit<
    Service,
    "_id" | "restaurantId" | "status" | "type" | "createdAt" | "updatedAt"
  >,
  restaurantId: string,
) {
  try {
    await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();

    const document = mapServiceModelToDocument(service, restaurantId);

    await db.collection<ServiceDocument>("products").insertOne(document);

    revalidatePath(`/dashboard/restaurants/${restaurantId}/services`);
    return { success: true };
  } catch (error: any) {
    console.error("Create service error:", error);
    return { success: false, error: error.message };
  }
}

export async function updateService(
  id: string,
  service: Omit<
    Service,
    "_id" | "restaurantId" | "type" | "createdAt" | "updatedAt"
  >,
  restaurantId: string,
) {
  try {
    await ensureRestaurantAccess(restaurantId);

    if (!ObjectId.isValid(id)) {
      return { success: false, error: "Invalid service id" };
    }

    const db = await getDatabase();

    const update = mapServiceModelToUpdate(service);

    await db.collection<ServiceDocument>("products").updateOne(
      {
        _id: new ObjectId(id),
        restaurantId: new ObjectId(restaurantId),
        type: "service",
      },
      { $set: update },
    );

    revalidatePath(`/dashboard/restaurants/${restaurantId}/services`);
    return { success: true };
  } catch (error: any) {
    console.error("Update service error:", error);
    return { success: false, error: error.message };
  }
}

export async function deleteService(id: string, restaurantId: string) {
  try {
    await ensureRestaurantAccess(restaurantId);

    if (!ObjectId.isValid(id)) {
      return { success: false, error: "Invalid service id" };
    }

    const db = await getDatabase();

    await db.collection<ServiceDocument>("products").deleteOne({
      _id: new ObjectId(id),
      restaurantId: new ObjectId(restaurantId),
      type: "service",
    });

    // Remove service from menus's product
    await db
      .collection<MenuDocument>("menus")
      .updateMany(
        { restaurantId: new ObjectId(restaurantId) },
        { $pull: { products: new ObjectId(id) } },
      );

    revalidatePath(`/dashboard/restaurants/${restaurantId}/services`);
    return { success: true };
  } catch (error: any) {
    console.error("Delete service error:", error);
    return { success: false, error: error.message };
  }
}
