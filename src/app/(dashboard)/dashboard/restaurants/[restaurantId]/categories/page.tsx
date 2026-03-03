import CategoriesView from "@/features/dashboard/restaurant/categories/CategoriesView";
import { canAccessRestaurant } from "@/services/auth";
import { fetchCategories } from "@/services/categories";
import { redirect } from "next/navigation";

interface CategoriesProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function Categories({ params }: CategoriesProps) {
  const { restaurantId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const categories = await fetchCategories(restaurantId);
  const dishCategories = categories.filter(
    (category) => category.type == "dish",
  );
  const drinkCategories = categories.filter(
    (category) => category.type == "drink",
  );
  const extraCategories = categories.filter(
    (category) => category.type == "extra",
  );
  const serviceCategories = categories.filter(
    (category) => category.type == "service",
  );

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-medium text-lg md:text-xl">
        Categorie
      </p>
      <CategoriesView
        restaurantId={restaurantId}
        dishCategories={dishCategories}
        drinkCategories={drinkCategories}
        extraCategories={extraCategories}
        serviceCategories={serviceCategories}
      />
    </div>
  );
}
