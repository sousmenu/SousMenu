"use server";

import { getDatabase } from "@/lib/mongodb";
import { Menu } from "@/utils/types";
import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";

export async function createMenu(menu: Omit<Menu, "_id">) {
  try {
    const db = await getDatabase();
    await db.collection("menus").insertOne({ ...menu, createdAt: new Date() });

    revalidatePath("/dashboard/menus");
    return { success: true };
  } catch (error) {
    console.error("Errore durante la creazione del menu:", error);
    return {
      success: false,
      error: "Errore durante la creazione del menu",
    };
  }
}

export async function updateMenu(id: string, menu: Omit<Menu, "_id">) {
  try {
    const db = await getDatabase();
    await db.collection("menus").updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          ...menu,
          updatedAt: new Date(),
        },
      },
    );

    revalidatePath("/dashboard/menus");
    return { success: true };
  } catch (error) {
    console.error("Errore durante la modifica del menu:", error);
    return {
      success: false,
      error: "Errore durante la modifica del menu",
    };
  }
}

export async function deleteMenu(id: string) {
  try {
    const db = await getDatabase();
    await db.collection("menus").deleteOne({
      _id: new ObjectId(id),
    });

    revalidatePath("/dashboard/menus");
    return { success: true };
  } catch (error) {
    console.error("Errore durante la cancellazione del menu:", error);
    return {
      success: false,
      error: "Errore durante la cancellazione del menu",
    };
  }
}
