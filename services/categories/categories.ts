import { getDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { Category } from "@/types/models";
import { CategoryDocument } from "@/types/documents";
import { mapCategoryDocumentToModel } from "@/utils/mappers";

export async function fetchCategories(
  restaurantId: string,
  type?: "dish" | "drink" | "ingredient",
): Promise<Category[]> {
  if (!ObjectId.isValid(restaurantId)) return [];

  const db = await getDatabase();

  const docs = await db
    .collection<CategoryDocument>("categories")
    .find({
      restaurantId: new ObjectId(restaurantId),
      ...(type && { type }),
    })
    .toArray();

  return docs.map(mapCategoryDocumentToModel);
}

export async function fetchCategoryById(
  id: string,
  restaurantId: string,
  type: "dish" | "drink" | "ingredient",
): Promise<Category | null> {
  if (!ObjectId.isValid(id) || !ObjectId.isValid(restaurantId)) return null;

  const db = await getDatabase();

  const doc = await db.collection<CategoryDocument>("categories").findOne({
    _id: new ObjectId(id),
    restaurantId: new ObjectId(restaurantId),
    type,
  });

  return doc ? mapCategoryDocumentToModel(doc) : null;
}
