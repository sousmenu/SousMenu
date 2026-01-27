import { IngredientForm } from "@/components/pages/dashboard/restaurants/pages/ingredients/forms/IngredientForm";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function IngredientsCreate() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Nuovo ingrediente
      </p>
      <IngredientForm />
    </div>
  );
}
