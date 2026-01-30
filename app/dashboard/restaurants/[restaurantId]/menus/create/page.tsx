import { MenuForm } from "@/components/pages/dashboard/restaurants/pages/menus/forms/MenuForm";
import { canAccessRestaurant } from "@/services/auth";
import { fetchCategories } from "@/services/categories";
import { fetchDishes } from "@/services/dishes";
import { redirect } from "next/navigation";

interface MenusCreateProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function MenusCreate({ params }: MenusCreateProps) {
  const { restaurantId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const [dishCategories, dishes] = await Promise.all([
    fetchCategories(restaurantId, "dish"),
    fetchDishes(restaurantId),
  ]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">Nuovo Menu</p>
      <MenuForm
        dishCategories={dishCategories}
        dishes={dishes}
        restaurantId={restaurantId}
      />
    </div>
  );
}
