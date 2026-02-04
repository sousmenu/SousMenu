import { getDatabase } from "@/lib/mongodb";
import { Restaurant } from "@/utils/types";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function fetchRestaurants(): Promise<Restaurant[]> {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) return [];

  const db = await getDatabase();
  const isAdmin = session.user.role === "admin";

  const restaurants = await db
    .collection<Restaurant>("restaurants")
    .find(!isAdmin ? { allowedUsers: session.user.id } : {})
    .toArray();

  return restaurants.map((doc: any) => ({
    ...doc,
    _id: doc._id.toString(),
  }));
}

export async function fetchRestaurantBySlug(
  slug: string,
): Promise<Restaurant | null> {
  const db = await getDatabase();

  const restaurant = await db
    .collection<Restaurant>("restaurants")
    .findOne({ slug: slug });

  if (!restaurant) return null;

  return { ...restaurant, _id: restaurant._id.toString() };
}
