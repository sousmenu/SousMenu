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

export async function updateIngredient(
  id: string,
  ingredient: Omit<Ingredient, "_id">,
) {
  try {
    const db = await getDatabase();

    await db.collection("ingredients").updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          name: ingredient.name,
          category: ingredient.category,
          status: ingredient.status,
          allergens: ingredient.allergens,
          updatedAt: new Date(),
        },
      },
    );

    revalidatePath("/dashboard/ingredients");

    return { success: true };
  } catch (error) {
    console.error("Errore durante l'update:", error);
    return { success: false, error: "Errore durante l'aggiornamento" };
  }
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
