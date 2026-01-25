import { getDatabase } from "@/lib/mongodb";
import { Ingredient } from "@/utils/types";

export async function fetchIngredients(): Promise<Ingredient[]> {
  const db = await getDatabase();
  const ingredients = await db.collection("ingredients").find({}).toArray();

  return ingredients.map((doc: Ingredient) => ({
    ...doc,
    _id: doc._id.toString(),
  }));
}
