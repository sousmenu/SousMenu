import { getDatabase } from "@/lib/mongodb";
import { Ingredient } from "@/utils/types";
import { ObjectId } from "mongodb";

export async function fetchIngredients(): Promise<Ingredient[]> {
  const db = await getDatabase();
  const ingredients = await db
    .collection<Ingredient>("ingredients")
    .find({})
    .toArray();

  return ingredients.map((doc: Ingredient) => ({
    ...doc,
    _id: doc._id.toString(),
  }));
}

export async function fetchIngredientById(
  id: string,
): Promise<Ingredient | null> {
  const db = await getDatabase();
  const doc = await db
    .collection("ingredients")
    .findOne({ _id: new ObjectId(id) });

  if (!doc) return null;

  return {
    ...doc,
    _id: doc._id.toString(),
  } as Ingredient;
}

export async function getIngredientsMap() {
  const ingredients = await fetchIngredients();

  return new Map(ingredients.map((ing) => [ing._id, ing]));
}
