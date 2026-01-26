"use server";

import { getDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { Dish } from "@/utils/types";
import { revalidatePath } from "next/cache";

export async function createDish(dish: Omit<Dish, "_id">) {
  try {
    const db = await getDatabase();
    await db
      .collection("dishes")
      .insertOne({ ...dish, price: Number(dish.price), createdAt: new Date() });

    revalidatePath("/dashboard/dishes");
    return { success: true };
  } catch (error) {
    console.error("Errore durante la creazione del piatto:", error);
    return {
      success: false,
      error: "Errore durante la creazione del piatto",
    };
  }
}

export async function updateDish(id: string, dish: Omit<Dish, "_id">) {
  try {
    const db = await getDatabase();
    await db.collection("dishes").updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          ...dish,
          price: Number(dish.price),
          updatedAt: new Date(),
        },
      },
    );

    revalidatePath("/dashboard/dishes");
    return { success: true };
  } catch (error) {
    console.error("Errore durante la modifica del piatto:", error);
    return {
      success: false,
      error: "Errore durante la modifica del piatto",
    };
  }
}

export async function deleteDish(id: string) {
  try {
    const db = await getDatabase();
    await db.collection("dishes").deleteOne({
      _id: new ObjectId(id),
    });

    revalidatePath("/dashboard/dishes");
    return { success: true };
  } catch (error) {
    console.error("Errore durante la cancellazione dell'ingrediente:", error);
    return {
      success: false,
      error: "Errore durante la cancellazione dell'ingrediente",
    };
  }
}
