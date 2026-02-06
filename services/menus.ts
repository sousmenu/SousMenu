import { getDatabase } from "@/lib/mongodb";
import { Dish, Ingredient, Menu, MenuDetailed } from "@/utils/types";
import { Filter, ObjectId } from "mongodb";

export async function fetchMenus(
  restaurantId: string,
  filter: Filter<Menu> = {},
): Promise<Menu[]> {
  if (!ObjectId.isValid(restaurantId)) return [];

  const db = await getDatabase();
  const menus = await db
    .collection<Menu>("menus")
    .find({
      restaurantId: new ObjectId(restaurantId),
      ...filter,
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

export async function fetchMenuDetailed(menuId: string, restaurantId: string) {
  if (!ObjectId.isValid(menuId) || !ObjectId.isValid(restaurantId)) {
    return null;
  }

  const db = await getDatabase();

  const [menu] = await db
    .collection("menus")
    .aggregate([
      {
        $match: {
          _id: new ObjectId(menuId),
          restaurantId: new ObjectId(restaurantId),
        },
      },
      {
        $lookup: {
          from: "products",
          let: { productIds: "$dishes" },
          pipeline: [
            {
              $match: {
                $expr: { $in: ["$_id", "$$productIds"] },
              },
            },
            {
              $lookup: {
                from: "ingredients",
                let: { ingredientIds: "$ingredients" },
                pipeline: [
                  {
                    $match: {
                      $expr: { $in: ["$_id", "$$ingredientIds"] },
                    },
                  },
                ],
                as: "ingredients",
              },
            },
          ],
          as: "dishes",
        },
      },
    ])
    .toArray();

  if (!menu) return null;

  return {
    ...menu,
    _id: menu._id.toString(),
    restaurantId: menu.restaurantId.toString(),
    dishes: menu.dishes.map((dish: any) => ({
      ...dish,
      _id: dish._id.toString(),
      restaurantId: dish.restaurantId.toString(),
      ingredients: dish.ingredients.map((ing: any) => ({
        ...ing,
        _id: ing._id.toString(),
        restaurantId: ing.restaurantId.toString(),
      })),
    })),
  } as MenuDetailed;
}
