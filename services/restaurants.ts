import { getDatabase } from "@/lib/mongodb";
import { Restaurant } from "@/utils/types";
import { User } from "better-auth";

export async function fetchRestaurants(
  userId: string,
  isAdmin: boolean = false,
): Promise<Restaurant[]> {
  const db = await getDatabase();

  const restaurants = await db
    .collection<Restaurant>("restaurants")
    .find(!isAdmin ? { allowedUsers: userId } : {})
    .toArray();

  return restaurants.map((doc: Restaurant) => ({
    ...doc,
    _id: doc._id.toString(),
  }));
}
