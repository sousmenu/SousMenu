import IngredientsView from "@/components/pages/dashboard/restaurants/pages/ingredients/IngredientsView";
import { auth } from "@/lib/auth";
import { fetchIngredients } from "@/services/ingredients";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function Ingredients() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const ingredients = await fetchIngredients();

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Ingredienti
      </p>
      <IngredientsView ingredients={ingredients} />
    </div>
  );
}
