"use server";

import { getDatabase } from "@/lib/mongodb";
import {} from "@/services/ingredients";
import { Ingredient } from "@/utils/types";
import { revalidatePath } from "next/cache";

export async function createIngredient(ingredient: Omit<Ingredient, "_id">) {
  const db = await getDatabase();
  await db.collection("ingredients").insertOne(ingredient);

  revalidatePath("/dashboard/ingredients");
  return { success: true };
}
