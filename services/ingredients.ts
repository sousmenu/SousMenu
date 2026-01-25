import { getDatabase } from "@/lib/mongodb";
import { Allergen, Ingredient } from "@/utils/types";

export async function fetchIngredients(): Promise<Ingredient[]> {
  const db = await getDatabase();
  const ingredients = await db.collection("ingredients").find({}).toArray();

  return ingredients.map((doc: Ingredient) => ({
    ...doc,
    _id: doc._id.toString(),
  }));
}

export async function fetchAllergens(): Promise<Allergen[]> {
  const db = await getDatabase();
  const allergens = await db.collection("allergens").find({}).toArray();

  return allergens.map((doc: Allergen) => ({
    ...doc,
    _id: doc._id.toString(),
  }));
}
