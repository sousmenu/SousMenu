import { getDatabase } from "@/lib/mongodb";
import { ProductDocument } from "@/types/documents";
import { Product } from "@/types/models";
import { ObjectId } from "mongodb";
import { mapProductDocumentToModel } from "@/utils/mappers";

export async function fetchProducts(restaurantId: string): Promise<Product[]> {
  if (!ObjectId.isValid(restaurantId)) return [];

  const db = await getDatabase();
  const docs = await db
    .collection<ProductDocument>("products")
    .find({ restaurantId: new ObjectId(restaurantId) })
    .toArray();

  return docs.map(mapProductDocumentToModel);
}

export async function fetchProductById(
  id: string,
  restaurantId: string,
): Promise<Product | null> {
  if (!ObjectId.isValid(id) || !ObjectId.isValid(restaurantId)) return null;

  const db = await getDatabase();
  const doc = await db.collection<ProductDocument>("products").findOne({
    _id: new ObjectId(id),
    restaurantId: new ObjectId(restaurantId),
  });

  if (!doc) return null;
  return mapProductDocumentToModel(doc);
}
