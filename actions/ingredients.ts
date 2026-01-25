"use server";

import { getDatabase } from "@/lib/mongodb";
import {} from "@/services/ingredients";
import { Ingredient } from "@/utils/types";
import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";

export async function createIngredient(ingredient: Omit<Ingredient, "_id">) {
  const db = await getDatabase();
  await db.collection("ingredients").insertOne(ingredient);

  revalidatePath("/dashboard/ingredients");
  return { success: true };
}

export async function deleteIngredient(id: string) {
  try {
    const db = await getDatabase();

    await db.collection("ingredients").deleteOne({
      _id: new ObjectId(id),
    });

    revalidatePath("/dashboard/ingredients");

    return { success: true };
  } catch (error) {
    console.error("Errore DB:", error);
    throw new Error("Impossibile eliminare l'ingrediente");
  }
}
