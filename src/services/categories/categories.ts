import { getDatabase } from "@/lib/mongodb";
import { ObjectId, WithId } from "mongodb";
import { Category, CategoryType } from "@/types/models";
import { CategoryDocument, MenuDocument } from "@/types/documents";
import { mapCategoryDocumentToModel } from "@/utils/mappers";

export async function fetchCategories(
  restaurantId: string,
  type?: CategoryType,
): Promise<Category[]> {
  if (!ObjectId.isValid(restaurantId)) return [];

  const db = await getDatabase();

  const docs = await db
    .collection<CategoryDocument>("categories")
    .find({
      restaurantId: new ObjectId(restaurantId),
      ...(type && { type }),
    })
    .toArray();

  return docs.map(mapCategoryDocumentToModel);
}

export async function fetchOrderedCategories(
  menuId: string,
  restaurantId: string,
  type?: CategoryType,
): Promise<Category[]> {
  if (!ObjectId.isValid(restaurantId) || !ObjectId.isValid(menuId)) return [];

  const db = await getDatabase();

  const menu = await db.collection<MenuDocument>("menus").findOne({
    _id: new ObjectId(menuId),
    restaurantId: new ObjectId(restaurantId),
  });

  if (!menu) return [];

  const categories = await db
    .collection<CategoryDocument>("categories")
    .find({ _id: { $in: menu.categoryOrder }, ...(type && { type }) })
    .toArray();

  const categoriesById = new Map(categories.map((c) => [c._id!.toString(), c]));

  return menu.categoryOrder
    .map((id) => categoriesById.get(id.toString()))
    .filter(
      (category): category is WithId<CategoryDocument> =>
        category !== undefined,
    )
    .map(mapCategoryDocumentToModel);
}

export async function fetchCategoryById(
  id: string,
  restaurantId: string,
  type: CategoryType,
): Promise<Category | null> {
  if (!ObjectId.isValid(id) || !ObjectId.isValid(restaurantId)) return null;

  const db = await getDatabase();

  const doc = await db.collection<CategoryDocument>("categories").findOne({
    _id: new ObjectId(id),
    restaurantId: new ObjectId(restaurantId),
    type,
  });

  return doc ? mapCategoryDocumentToModel(doc) : null;
}
