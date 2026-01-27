import { getDatabase } from "@/lib/mongodb";
import { Restaurant } from "@/utils/types";

export async function fetchRestaurants(): Promise<Restaurant[]> {
  const db = await getDatabase();
  const restaurants = await db
    .collection<Restaurant>("restaurants")
    .find({})
    .toArray();

  return restaurants.map((doc: Restaurant) => ({
    ...doc,
    _id: doc._id.toString(),
  }));
}
