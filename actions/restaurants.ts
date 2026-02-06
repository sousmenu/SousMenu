"use server";

import { auth } from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";
import { Restaurant } from "@/utils/types";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9\-]/g, "");
}

async function generateUniqueSlug(db: any, name: string) {
  let baseSlug = slugify(name);
  let slug = baseSlug;
  let counter = 1;

  while (await db.collection("restaurants").findOne({ slug })) {
    counter++;
    slug = `${baseSlug}-${counter}`;
  }

  return slug;
}

export async function createRestaurants(
  restaurant: Omit<
    Restaurant,
    "_id" | "allowedUsers" | "createdAt" | "updatedAt" | "slug"
  >,
) {
  try {
    const db = await getDatabase();
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session)
      return {
        success: false,
        error: "Accesso negato",
      };

    const slug = await generateUniqueSlug(db, restaurant.name);

    await db.collection("restaurants").insertOne({
      ...restaurant,
      slug,
      allowedUsers: [session.user.id],
      createdAt: new Date(),
      updatedAt: new Date(),
    });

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
