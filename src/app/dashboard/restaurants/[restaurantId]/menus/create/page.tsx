import { MenuForm } from "@/components/pages/dashboard/restaurants/pages/restaurant/menus/forms/MenuForm";
import { canAccessRestaurant } from "@/features/auth/services";
import { fetchCategories } from "@/services/categories/categories";
import { fetchDishes } from "@/services/products/dishes";
import { fetchProducts } from "@/services/products/products";
import { redirect } from "next/navigation";

interface MenusCreateProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function MenusCreate({ params }: MenusCreateProps) {
  const { restaurantId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const [categories, products] = await Promise.all([
    fetchCategories(restaurantId),
    fetchProducts(restaurantId),
  ]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">Nuovo Menu</p>
      <MenuForm
        categories={categories}
        products={products}
        restaurantId={restaurantId}
      />
    </div>
  );
}
