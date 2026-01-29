import { getDatabase } from "@/lib/mongodb";
import { Menu } from "@/utils/types";
import { ObjectId } from "mongodb";

export async function fetchMenus(restaurantId: string): Promise<Menu[]> {
  if (!ObjectId.isValid(restaurantId)) return [];

  const db = await getDatabase();
  const menus = await db
    .collection<Menu>("menus")
    .find({
      restaurantId: new ObjectId(restaurantId),
    })
    .toArray();

  return menus.map((doc: Menu) => ({
    ...doc,
    _id: doc._id.toString(),
    restaurantId: doc.restaurantId.toString(),
  }));
}

export async function fetchMenuById(
  id: string,
  restaurantId: string,
): Promise<Menu | null> {
  if (!ObjectId.isValid(restaurantId)) return null;

  const db = await getDatabase();
  const doc = await db.collection("menus").findOne({
    _id: new ObjectId(id),
    restaurantId: new ObjectId(restaurantId),
  });

  if (!doc) return null;

  return {
    ...doc,
    _id: doc._id.toString(),
    restaurantId: doc.restaurantId.toString(),
  } as Menu;
}
