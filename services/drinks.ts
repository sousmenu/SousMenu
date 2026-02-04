import { getDatabase } from "@/lib/mongodb";
import { Drink } from "@/utils/types";
import { ObjectId } from "mongodb";

export async function fetchDrinks(restaurantId: string): Promise<Drink[]> {
  if (!ObjectId.isValid(restaurantId)) return [];

  const db = await getDatabase();
  const dishes = await db
    .collection<Drink>("products")
    .find({
      restaurantId: new ObjectId(restaurantId),
      type: "drink",
    })
    .toArray();

  return dishes.map((doc: Drink) => ({
    ...doc,
    _id: doc._id.toString(),
    restaurantId: doc.restaurantId.toString(),
  }));
}

export async function fetchDrinkById(
  id: string,
  restaurantId: string,
): Promise<Drink | null> {
  if (!ObjectId.isValid(restaurantId)) return null;

  const db = await getDatabase();
  const doc = await db.collection("products").findOne({
    _id: new ObjectId(id),
    restaurantId: new ObjectId(restaurantId),
    type: "drink",
  });

  if (!doc) return null;

  return {
    ...doc,
    _id: doc._id.toString(),
    restaurantId: doc.restaurantId.toString(),
  } as Drink;
}
