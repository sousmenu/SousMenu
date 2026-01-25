import { getDatabase } from "@/lib/mongodb";
import { Allergen, Ingredient, IngredientCategory } from "@/utils/types";
import { ObjectId } from "mongodb";

export async function fetchIngredients(): Promise<Ingredient[]> {
  const db = await getDatabase();
  const ingredients = await db.collection("ingredients").find({}).toArray();

  return ingredients.map((doc: Ingredient) => ({
    ...doc,
    _id: doc._id.toString(),
  }));
}

export async function fetchIngredientById(id: string) {
  const db = await getDatabase();
  const doc = await db
    .collection("ingredients")
    .findOne({ _id: new ObjectId(id) });

  if (!doc) return null;

  return {
    ...doc,
    _id: doc._id.toString(),
  };
}

export async function fetchAllergens(): Promise<Allergen[]> {
  const db = await getDatabase();
  const allergens = await db.collection("allergens").find({}).toArray();

  return allergens.map((doc: Allergen) => ({
    ...doc,
    _id: doc._id.toString(),
  }));
}

export async function fetchIngredientCategories(): Promise<
  IngredientCategory[]
> {
  const db = await getDatabase();
  const ingredientCategories = await db
    .collection("ingredient_categories")
    .find({})
    .toArray();

  return ingredientCategories.map((doc: Allergen) => ({
    ...doc,
    _id: doc._id.toString(),
  }));
}
