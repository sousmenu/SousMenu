import { getDatabase } from "@/lib/mongodb";
import { IngredientDocument } from "@/types/documents";
import { mapIngredientDocumentToModel } from "@/utils/mappers";
import { Ingredient } from "@/types/models";
import { ObjectId } from "mongodb";

export async function fetchIngredients(
  restaurantId: string,
): Promise<Ingredient[]> {
  if (!ObjectId.isValid(restaurantId)) return [];

  const db = await getDatabase();

  const docs = await db
    .collection<IngredientDocument>("ingredients")
    .find({ restaurantId: new ObjectId(restaurantId) })
    .toArray();

  return docs.map(mapIngredientDocumentToModel);
}

export async function fetchIngredientById(
  id: string,
  restaurantId: string,
): Promise<Ingredient | null> {
  if (!ObjectId.isValid(id) || !ObjectId.isValid(restaurantId)) return null;

  const db = await getDatabase();

  const doc = await db.collection<IngredientDocument>("ingredients").findOne({
    _id: new ObjectId(id),
    restaurantId: new ObjectId(restaurantId),
  });

  if (!doc) return null;

  return mapIngredientDocumentToModel(doc);
}
