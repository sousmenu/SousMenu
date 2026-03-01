import { getDatabase } from "@/lib/mongodb";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { RestaurantDocument } from "@/types/documents";
import { mapRestaurantDocumentToModel } from "@/utils/mappers";
import { Restaurant } from "@/types/models";
import { ObjectId } from "mongodb";

export async function fetchRestaurants(): Promise<Restaurant[]> {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) return [];

  const db = await getDatabase();
  const isAdmin = session.user.role === "admin";

  const docs = await db
    .collection<RestaurantDocument>("restaurants")
    .find(!isAdmin ? { allowedUsers: new ObjectId(session.user.id) } : {})
    .toArray();

  return docs.map(mapRestaurantDocumentToModel);
}

export async function fetchRestaurantById(
  id: string,
): Promise<Restaurant | null> {
  const db = await getDatabase();

  const doc = await db
    .collection<RestaurantDocument>("restaurants")
    .findOne({ _id: new ObjectId(id) });

  if (!doc) return null;

  return mapRestaurantDocumentToModel(doc);
}

export async function fetchRestaurantBySlug(
  slug: string,
): Promise<Restaurant | null> {
  const db = await getDatabase();

  const doc = await db
    .collection<RestaurantDocument>("restaurants")
    .findOne({ slug });

  if (!doc) return null;

  return mapRestaurantDocumentToModel(doc);
}
