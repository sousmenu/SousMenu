"use server";

import { getDatabase } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { Ingredient } from "@/utils/types";
import { revalidatePath } from "next/cache";

export async function createIngredient(ingredient: Omit<Ingredient, "_id">) {
  try {
    const db = await getDatabase();
    await db
      .collection("ingredients")
      .insertOne({ ...ingredient, createdAt: new Date() });

    revalidatePath("/dashboard/ingredients");
    return { success: true };
  } catch (error) {
    console.error("Errore durante la creazione dell'ingrediente:", error);
    return {
      success: false,
      error: "Errore durante la creazione dell'ingrediente",
    };
  }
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
    console.error("Errore durante la modifica dell'ingrediente:", error);
    return {
      success: false,
      error: "Errore durante la modifica dell'ingrediente",
    };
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
    console.error("Errore durante la cancellazione dell'ingrediente:", error);
    return {
      success: false,
      error: "Errore durante la cancellazione dell'ingrediente",
    };
  }
}
