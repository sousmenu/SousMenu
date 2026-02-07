import { getDatabase } from "@/lib/mongodb";
import { MenuDocument } from "@/types/documents";
import { mapMenuDocumentToModel } from "@/utils/mappers";
import { Menu } from "@/types/models";
import { Filter, ObjectId } from "mongodb";

export async function fetchMenus(
  restaurantId: string,
  filter: Filter<MenuDocument> = {},
): Promise<Menu[]> {
  if (!ObjectId.isValid(restaurantId)) return [];

  const db = await getDatabase();
  const menus = await db
    .collection<MenuDocument>("menus")
    .find({
      restaurantId: new ObjectId(restaurantId),
      ...filter,
    })
    .toArray();

  return menus.map((doc) => mapMenuDocumentToModel(doc));
}

export async function fetchMenuById(
  id: string,
  restaurantId: string,
): Promise<Menu | null> {
  if (!ObjectId.isValid(id) || !ObjectId.isValid(restaurantId)) return null;

  const db = await getDatabase();

  const doc = await db.collection<MenuDocument>("menus").findOne({
    _id: new ObjectId(id),
    restaurantId: new ObjectId(restaurantId),
  });

  if (!doc) return null;

  return mapMenuDocumentToModel(doc);
}

export async function fetchMenuDetailed(menuId: string, restaurantId: string) {
  return null;
}
