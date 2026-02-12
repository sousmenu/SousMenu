"use server";

import { auth } from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { RestaurantDocument } from "@/types/documents";
import { slugify } from "@/utils/helpers";
import { Restaurant } from "@/types/models";
import { mapRestaurantModelToDocument } from "@/utils/mappers";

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
    "_id" | "allowedUsers" | "createdAt" | "updatedAt" | "slug" | "menusOrder"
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
