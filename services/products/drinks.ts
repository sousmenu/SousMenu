import { getDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { Drink } from "@/types/models";
import { DrinkDocument } from "@/types/documents";
import { mapDrinkDocumentToModel } from "@/utils/mappers";

export async function fetchDrinks(restaurantId: string): Promise<Drink[]> {
  if (!ObjectId.isValid(restaurantId)) return [];

  const db = await getDatabase();
  const docs = await db
    .collection<DrinkDocument>("products")
    .find({ restaurantId: new ObjectId(restaurantId), type: "drink" })
    .toArray();

  return docs.map(mapDrinkDocumentToModel);
}

export async function fetchDrinkById(
  id: string,
  restaurantId: string,
): Promise<Drink | null> {
  if (!ObjectId.isValid(id) || !ObjectId.isValid(restaurantId)) return null;

  const db = await getDatabase();
  const doc = await db.collection<DrinkDocument>("products").findOne({
    _id: new ObjectId(id),
    restaurantId: new ObjectId(restaurantId),
    type: "drink",
  });

  return doc ? mapDrinkDocumentToModel(doc) : null;
}
