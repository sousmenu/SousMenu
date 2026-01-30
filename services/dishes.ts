import { getDatabase } from "@/lib/mongodb";
import { Dish, DishCategory } from "@/utils/types";
import { ObjectId } from "mongodb";

export async function fetchDishes(restaurantId: string): Promise<Dish[]> {
  if (!ObjectId.isValid(restaurantId)) return [];

  const db = await getDatabase();
  const dishes = await db
    .collection<Dish>("products")
    .find({
      restaurantId: new ObjectId(restaurantId),
      type: "dish",
    })
    .toArray();

  return dishes.map((doc: Dish) => ({
    ...doc,
    _id: doc._id.toString(),
    restaurantId: doc.restaurantId.toString(),
  }));
}

export async function fetchDishById(
  id: string,
  restaurantId: string,
): Promise<Dish | null> {
  if (!ObjectId.isValid(restaurantId)) return null;

  const db = await getDatabase();
  const doc = await db.collection("products").findOne({
    _id: new ObjectId(id),
    restaurantId: new ObjectId(restaurantId),
    type: "dish",
  });

  if (!doc) return null;

  return {
    ...doc,
    _id: doc._id.toString(),
    restaurantId: doc.restaurantId.toString(),
  } as Dish;
}

export async function fetchDishCategories(restaurantId: string) {
  if (!ObjectId.isValid(restaurantId)) return [];

  const db = await getDatabase();
  const dishCategories = await db
    .collection<DishCategory>("dish_categories")
    .find({ restaurantId: new ObjectId(restaurantId) })
    .toArray();

  return dishCategories.map((doc: DishCategory) => ({
    ...doc,
    _id: doc._id.toString(),
    restaurantId: doc.restaurantId.toString(),
  }));
}
