import { getDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { Extra } from "@/types/models";
import { ExtraDocument } from "@/types/documents";
import { mapExtraDocumentToModel } from "@/utils/mappers";

export async function fetchExtras(restaurantId: string): Promise<Extra[]> {
  if (!ObjectId.isValid(restaurantId)) return [];

  const db = await getDatabase();
  const docs = await db
    .collection<ExtraDocument>("products")
    .find({
      restaurantId: new ObjectId(restaurantId),
      type: "extra",
    })
    .toArray();

  return docs.map(mapExtraDocumentToModel);
}

export async function fetchExtraById(
  id: string,
  restaurantId: string,
): Promise<Extra | null> {
  if (!ObjectId.isValid(id) || !ObjectId.isValid(restaurantId)) return null;

  const db = await getDatabase();
  const doc = await db.collection<ExtraDocument>("products").findOne({
    _id: new ObjectId(id),
    restaurantId: new ObjectId(restaurantId),
    type: "extra",
  });

  return doc ? mapExtraDocumentToModel(doc) : null;
}
