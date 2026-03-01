import { getDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { Service } from "@/types/models";
import { ServiceDocument } from "@/types/documents";
import { mapServiceDocumentToModel } from "@/utils/mappers";

export async function fetchServices(restaurantId: string): Promise<Service[]> {
  if (!ObjectId.isValid(restaurantId)) return [];

  const db = await getDatabase();

  const docs = await db
    .collection<ServiceDocument>("products")
    .find({
      restaurantId: new ObjectId(restaurantId),
      type: "service",
    })
    .toArray();

  return docs.map(mapServiceDocumentToModel);
}

export async function fetchServiceById(
  id: string,
  restaurantId: string,
): Promise<Service | null> {
  if (!ObjectId.isValid(id) || !ObjectId.isValid(restaurantId)) return null;

  const db = await getDatabase();

  const doc = await db.collection<ServiceDocument>("products").findOne({
    _id: new ObjectId(id),
    restaurantId: new ObjectId(restaurantId),
    type: "service",
  });

  return doc ? mapServiceDocumentToModel(doc) : null;
}
