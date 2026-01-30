import { getDatabase } from "@/lib/mongodb";
import { Extra } from "@/utils/types";
import { ObjectId } from "mongodb";

export async function fetchExtras(restaurantId: string): Promise<Extra[]> {
  if (!ObjectId.isValid(restaurantId)) return [];

  const db = await getDatabase();
  const extras = await db
    .collection<Extra>("products")
    .find({
      restaurantId: new ObjectId(restaurantId),
      type: "extra",
    })
    .toArray();

  return extras.map((doc: Extra) => ({
    ...doc,
    _id: doc._id.toString(),
    restaurantId: doc.restaurantId.toString(),
  }));
}

export async function fetchExtraById(
  id: string,
  restaurantId: string,
): Promise<Extra | null> {
  if (!ObjectId.isValid(restaurantId)) return null;

  const db = await getDatabase();
  const extra = await db.collection("products").findOne({
    _id: new ObjectId(id),
    restaurantId: new ObjectId(restaurantId),
    type: "extra",
  });

  if (!extra) return null;

  return {
    ...extra,
    _id: extra._id.toString(),
    restaurantId: extra.restaurantId.toString(),
  } as Extra;
}
