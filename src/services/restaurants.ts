import { getDatabase } from "@/lib/mongodb";
import { RestaurantDocument } from "@/types/documents";
import { mapRestaurantDocumentToModel } from "@/utils/mappers";
import { Restaurant } from "@/types/models";
import { ObjectId } from "mongodb";

export async function fetchRestaurants(
  userId: string,
  userRole: string | undefined | null,
): Promise<Restaurant[]> {
  if (!ObjectId.isValid(userId)) return [];

  const db = await getDatabase();
  const isAdmin = userRole === "admin";

  const docs = await db
    .collection<RestaurantDocument>("restaurants")
    .find(!isAdmin ? { allowedUsers: new ObjectId(userId) } : {})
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
