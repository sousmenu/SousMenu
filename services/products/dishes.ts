import { getDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { Dish } from "@/types/models";
import { DishDocument } from "@/types/documents";
import { mapDishDocumentToModel } from "@/utils/mappers";

export async function fetchDishes(restaurantId: string): Promise<Dish[]> {
  if (!ObjectId.isValid(restaurantId)) return [];

  const db = await getDatabase();
  const docs = await db
    .collection<DishDocument>("products")
    .find({ restaurantId: new ObjectId(restaurantId), type: "dish" })
    .toArray();

  return docs.map(mapDishDocumentToModel);
}

export async function fetchDishById(
  id: string,
  restaurantId: string,
): Promise<Dish | null> {
  if (!ObjectId.isValid(id) || !ObjectId.isValid(restaurantId)) return null;

  const db = await getDatabase();
  const doc = await db.collection<DishDocument>("products").findOne({
    _id: new ObjectId(id),
    restaurantId: new ObjectId(restaurantId),
    type: "dish",
  });

  return doc ? mapDishDocumentToModel(doc) : null;
}
