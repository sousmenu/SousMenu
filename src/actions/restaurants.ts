"use server";

import { auth } from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { slugify } from "@/utils/helpers";
import {
  mapRestaurantModelToDocument,
  mapRestaurantModelToUpdate,
} from "@/utils/mappers";
import { ensureRestaurantAccess } from "@/services/auth";
import { ObjectId } from "mongodb";
import { Restaurant } from "@/types/models";
import { RestaurantDocument } from "@/types/documents";

async function generateUniqueSlug(db: any, name: string) {
  const baseSlug = slugify(name);
  let slug = baseSlug;
  let counter = 1;

  while (await db.collection("restaurants").findOne({ slug })) {
    slug = `${baseSlug}-${++counter}`;
  }

  return slug;
}

export async function createRestaurant(
  restaurant: Omit<
    Restaurant,
    | "_id"
    | "allowedUsers"
    | "description"
    | "createdAt"
    | "updatedAt"
    | "slug"
    | "menusOrder"
  >,
) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return { success: false, error: "Accesso negato" };
    }

    const db = await getDatabase();
    const slug = await generateUniqueSlug(db, restaurant.name);

    const restaurantDocument = mapRestaurantModelToDocument(
      restaurant,
      slug,
      session.user.id,
    );

    await db
      .collection<RestaurantDocument>("restaurants")
      .insertOne(restaurantDocument);

    revalidatePath("/dashboard/restaurants");
    return { success: true };
  } catch (error) {
    console.error("Errore durante la creazione del ristorante:", error);
    return {
      success: false,
      error: "Errore durante la creazione del ristorante",
    };
  }
}

export async function updateRestaurant(
  restaurantId: string,
  restaurant: Omit<
    Restaurant,
    "_id" | "slug" | "menusOrder" | "allowedUsers" | "createdAt" | "updatedAt"
  >,
) {
  try {
    await ensureRestaurantAccess(restaurantId);

    if (!ObjectId.isValid(restaurantId))
      return { success: false, error: "Invalid id" };

    const db = await getDatabase();
    const update = mapRestaurantModelToUpdate(restaurant);

    await db.collection<RestaurantDocument>("restaurants").updateOne(
      {
        _id: new ObjectId(restaurantId),
      },
      { $set: update },
    );

    revalidatePath(`/dashboard/restaurants`);
    return { success: true };
  } catch (error: any) {
    console.error("Update restaurant error:", error);
    return { success: false, error: error.message };
  }
}
