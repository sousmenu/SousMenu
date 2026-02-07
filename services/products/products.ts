import { getDatabase } from "@/lib/mongodb";
import { Product } from "@/utils/types";
import { ObjectId } from "mongodb";

export async function fetchProducts(restaurantId: string): Promise<Product[]> {
  if (!ObjectId.isValid(restaurantId)) return [];

  const db = await getDatabase();
  const products = await db
    .collection<Product>("products")
    .find({
      restaurantId: new ObjectId(restaurantId),
    })
    .toArray();

  return products.map((doc: Product) => ({
    ...doc,
    _id: doc._id.toString(),
    restaurantId: doc.restaurantId.toString(),
  }));
}
