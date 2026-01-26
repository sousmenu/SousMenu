import { getDatabase } from "@/lib/mongodb";
import { Dish, DishCategory } from "@/utils/types";
import { ObjectId } from "mongodb";

export async function fetchDishes(): Promise<Dish[]> {
  const db = await getDatabase();
  const dishes = await db.collection("dishes").find({}).toArray();

  return dishes.map((doc: Dish) => ({
    ...doc,
    _id: doc._id.toString(),
  }));
}

export async function fetchDishById(id: string) {
  const db = await getDatabase();
  const doc = await db.collection("dishes").findOne({ _id: new ObjectId(id) });

  if (!doc) return null;

  return {
    ...doc,
    _id: doc._id.toString(),
  };
}

export async function getDishesMap() {
  const dishes = await fetchDishes();

  return new Map(dishes.map((dish) => [dish._id, dish]));
}

export async function fetchDishCategories() {
  const db = await getDatabase();
  const dishes = await db.collection("dish_categories").find({}).toArray();

  return dishes.map((doc: Dish) => ({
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
