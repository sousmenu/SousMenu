import { getDatabase } from "@/lib/mongodb";
import { Menu } from "@/utils/types";
import { ObjectId } from "mongodb";

export async function fetchMenus(): Promise<Menu[]> {
  const db = await getDatabase();
  const menus = await db.collection<Menu>("menus").find({}).toArray();

  return menus.map((doc: Menu) => ({
    ...doc,
    _id: doc._id.toString(),
  }));
}

export async function fetchMenuById(id: string): Promise<Menu | null> {
  const db = await getDatabase();
  const doc = await db.collection("menus").findOne({ _id: new ObjectId(id) });

  if (!doc) return null;

  return {
    ...doc,
    _id: doc._id.toString(),
  } as Menu;
}
