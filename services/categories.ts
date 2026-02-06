import { getDatabase } from "@/lib/mongodb";
import { Category } from "@/utils/types";
import { ObjectId } from "mongodb";

export async function fetchCategories(
  restaurantId: string,
  type?: "dish" | "drink" | "ingredient",
): Promise<Category[]> {
  if (!ObjectId.isValid(restaurantId)) return [];

  const db = await getDatabase();
  const categories = await db
    .collection<Category>("categories")
    .find({
      restaurantId: new ObjectId(restaurantId),
      ...(type && { type }), // Add type only if type is defined
    })
    .toArray();

  return categories.map((doc: Category) => ({
    ...doc,
    _id: doc._id.toString(),
    restaurantId: doc.restaurantId.toString(),
  }));
}

export async function fetchCategoryById(
  id: string,
  restaurantId: string,
  type: "dish" | "drink" | "ingredient",
): Promise<Category | null> {
  if (!ObjectId.isValid(restaurantId)) return null;

  const db = await getDatabase();
  const category = await db.collection("categories").findOne({
    _id: new ObjectId(id),
    restaurantId: new ObjectId(restaurantId),
    type: type,
  });

  if (!category) return null;

  return {
    ...category,
    _id: category._id.toString(),
    restaurantId: category.restaurantId.toString(),
  } as Category;
}
