import { getDatabase } from "@/lib/mongodb";
import { Dish, DishCategory } from "@/utils/types";
import { ObjectId } from "mongodb";

export async function fetchDishes(restaurantId: string): Promise<Dish[]> {
  const db = await getDatabase();
  const dishes = await db
    .collection<Dish>("dishes")
    .find({
      restaurantId: new ObjectId(restaurantId),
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
  const db = await getDatabase();
  const doc = await db.collection("dishes").findOne({
    _id: new ObjectId(id),
    restaurantId: new ObjectId(restaurantId),
  });

  if (!doc) return null;

  return {
    ...doc,
    _id: doc._id.toString(),
    restaurantId: doc.restaurantId.toString(),
  } as Dish;
}

export async function fetchDishCategories() {
  const db = await getDatabase();
  const dishCategories = await db
    .collection<DishCategory>("dish_categories")
    .find({})
    .toArray();

  return dishCategories.map((doc: DishCategory) => ({
    ...doc,
    _id: doc._id.toString(),
  }));
}

export async function getDishCategoriesMap(): Promise<
  Map<string, DishCategory>
> {
  const dishCategories = await fetchDishCategories();

  return new Map(
    dishCategories.map((category: DishCategory) => [category._id, category]),
  );
}
