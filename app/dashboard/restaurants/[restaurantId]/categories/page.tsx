import CategoriesView from "@/components/pages/dashboard/restaurants/pages/categories/CategoriesView";
import { canAccessRestaurant } from "@/services/auth/auth";
import { fetchCategories } from "@/services/categories/categories";
import { redirect } from "next/navigation";

interface CategoriesProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function Categories({ params }: CategoriesProps) {
  const { restaurantId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const [dishCategories, drinkCategories] = await Promise.all([
    fetchCategories(restaurantId, "dish"),
    fetchCategories(restaurantId, "drink"),
  ]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">Categorie</p>
      <CategoriesView
        dishCategories={dishCategories}
        drinkCategories={drinkCategories}
      />
    </div>
  );
}
