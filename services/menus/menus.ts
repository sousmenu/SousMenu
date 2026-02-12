import { getDatabase } from "@/lib/mongodb";
import {
  MenuDocument,
  ProductDocument,
  RestaurantDocument,
} from "@/types/documents";
import { Menu, MenuDetailed } from "@/types/models";
import {
  mapMenuDetailedDocumentToModel,
  mapMenuDocumentToModel,
} from "@/utils/mappers";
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

export async function fetchMenuDetailed(
  menuId: string,
  restaurantId: string,
): Promise<MenuDetailed | null> {
  if (!ObjectId.isValid(menuId) || !ObjectId.isValid(restaurantId)) return null;

  const db = await getDatabase();

  const [menu] = await db
    .collection<MenuDocument>("menus")
    .aggregate<MenuDocument & { products: ProductDocument[] }>([
      {
        $match: {
          _id: new ObjectId(menuId),
          restaurantId: new ObjectId(restaurantId),
        },
      },
      {
        $lookup: {
          from: "products",
          let: { productIds: "$products" },
          pipeline: [{ $match: { $expr: { $in: ["$_id", "$$productIds"] } } }],
          as: "products",
        },
      },
    ])
    .toArray();

  if (!menu) return null;

  const productDocs = menu.products as ProductDocument[];

  return mapMenuDetailedDocumentToModel(menu, productDocs);
}
