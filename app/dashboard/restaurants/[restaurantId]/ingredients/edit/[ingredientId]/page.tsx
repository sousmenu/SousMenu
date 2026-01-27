import { IngredientForm } from "@/components/pages/dashboard/restaurants/pages/ingredients/forms/IngredientForm";
import { auth } from "@/lib/auth";
import { fetchIngredientById } from "@/services/ingredients";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";

interface IngredientEditProps {
  params: Promise<{ ingredientId: string }>;
}

export default async function IngredientEdit({ params }: IngredientEditProps) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const { ingredientId } = await params;
  const ingredient = await fetchIngredientById(ingredientId);

  if (!ingredient) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Modifica ingrediente
      </p>
      <IngredientForm initialData={ingredient} />
    </div>
  );
}
