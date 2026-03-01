import { RestaurantDocument } from "@/features/restaurants/types";
import { getDatabase } from "@/lib/mongodb";
import { MenuDocument } from "@/types/documents";
import { Menu } from "@/types/models";
import { mapMenuDocumentToModel } from "@/utils/mappers";
import { Filter, ObjectId, WithId } from "mongodb";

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

export async function fetchOrderedMenus(
  restaurantId: string,
  filter: Filter<MenuDocument> = {},
): Promise<Menu[]> {
  if (!ObjectId.isValid(restaurantId)) return [];

  const db = await getDatabase();

  const restaurant = await db
    .collection<RestaurantDocument>("restaurants")
    .findOne({ _id: new ObjectId(restaurantId) });

  if (!restaurant) return [];

  const menus = await db
    .collection<MenuDocument>("menus")
    .find({ _id: { $in: restaurant.menusOrder }, ...filter })
    .toArray();

  const menusById = new Map(menus.map((m) => [m._id!.toString(), m]));

  return restaurant.menusOrder
    .map((id) => menusById.get(id.toString()))
    .filter((menu): menu is WithId<MenuDocument> => menu !== undefined)
    .map(mapMenuDocumentToModel);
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
