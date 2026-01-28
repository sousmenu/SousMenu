import { getDatabase } from "@/lib/mongodb";
import { Ingredient } from "@/utils/types";
import { ObjectId } from "mongodb";

export async function fetchIngredients(
  restaurantId: string,
): Promise<Ingredient[]> {
  const db = await getDatabase();
  const ingredients = await db
    .collection<Ingredient>("ingredients")
    .find({
      restaurantId: new ObjectId(restaurantId),
    })
    .toArray();

  return ingredients.map((doc: Ingredient) => ({
    ...doc,
    _id: doc._id.toString(),
    restaurantId: doc.restaurantId.toString(),
  }));
}

export async function fetchIngredientById(
  id: string,
  restaurantId: string,
): Promise<Ingredient | null> {
  const db = await getDatabase();
  const doc = await db.collection("ingredients").findOne({
    _id: new ObjectId(id),
    restaurantId: new ObjectId(restaurantId),
  });

  if (!doc) return null;

  return {
    ...doc,
    _id: doc._id.toString(),
    restaurantId: doc.restaurantId.toString(),
  } as Ingredient;
}

export function createIngredientsMap(ingredients: Ingredient[]) {
  const ingredientsMap: Record<string, Ingredient> = {};
  ingredients.forEach((ing) => {
    ingredientsMap[ing._id] = ing;
  });

  return ingredientsMap;
}
