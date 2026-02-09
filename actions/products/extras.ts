"use server";

import { getDatabase } from "@/lib/mongodb";
import { revalidatePath } from "next/cache";
import { ObjectId } from "mongodb";
import { ensureRestaurantAccess } from "@/services/auth/auth";
import { Extra } from "@/types/models";
import { ExtraDocument } from "@/types/documents";
import {
  mapExtraModelToDocument,
  mapExtraModelToUpdate,
} from "@/utils/mappers";

export async function createExtra(
  extra: Omit<
    Extra,
    "_id" | "restaurantId" | "type" | "status" | "createdAt" | "updatedAt"
  >,
  restaurantId: string,
) {
  try {
    await ensureRestaurantAccess(restaurantId);

    const db = await getDatabase();
    const document = mapExtraModelToDocument(extra, restaurantId);

    await db.collection<ExtraDocument>("products").insertOne(document);

    revalidatePath(`/dashboard/restaurants/${restaurantId}/extras`);
    return { success: true };
  } catch (error: any) {
    console.error("Create extra error:", error);
    return { success: false, error: error.message };
  }
}

export async function updateExtra(
  id: string,
  extra: Omit<
    Extra,
    "_id" | "restaurantId" | "type" | "createdAt" | "updatedAt"
  >,
  restaurantId: string,
) {
  try {
    await ensureRestaurantAccess(restaurantId);

    if (!ObjectId.isValid(id)) {
      return { success: false, error: "Invalid extra id" };
    }

    const db = await getDatabase();
    const update = mapExtraModelToUpdate(extra);

    await db.collection<ExtraDocument>("products").updateOne(
      {
        _id: new ObjectId(id),
        restaurantId: new ObjectId(restaurantId),
        type: "extra",
      },
      { $set: update },
    );

    revalidatePath(`/dashboard/restaurants/${restaurantId}/extras`);
    return { success: true };
  } catch (error: any) {
    console.error("Update extra error:", error);
    return { success: false, error: error.message };
  }
}

export async function updateExtraStatus(
  id: string,
  status: boolean,
  restaurantId: string,
) {
  try {
    await ensureRestaurantAccess(restaurantId);

    if (!ObjectId.isValid(id)) {
      return { success: false, error: "Invalid extra id" };
    }

    const db = await getDatabase();
    const result = await db.collection<ExtraDocument>("products").updateOne(
      {
        _id: new ObjectId(id),
        restaurantId: new ObjectId(restaurantId),
        type: "extra",
      },
      {
        $set: { status },
      },
    );

    revalidatePath(`/dashboard/restaurants/${restaurantId}/extras`);

    return { success: true };
  } catch (error: any) {
    console.error("Update service error:", error);
    return { success: false, error: error.message };
  }
}

export async function deleteExtra(id: string, restaurantId: string) {
  try {
    await ensureRestaurantAccess(restaurantId);

    if (!ObjectId.isValid(id)) {
      return { success: false, error: "Invalid extra id" };
    }

    const db = await getDatabase();
    await db.collection<ExtraDocument>("products").deleteOne({
      _id: new ObjectId(id),
      restaurantId: new ObjectId(restaurantId),
      type: "extra",
    });

    revalidatePath(`/dashboard/restaurants/${restaurantId}/extras`);
    return { success: true };
  } catch (error: any) {
    console.error("Delete extra error:", error);
    return { success: false, error: error.message };
  }
}
