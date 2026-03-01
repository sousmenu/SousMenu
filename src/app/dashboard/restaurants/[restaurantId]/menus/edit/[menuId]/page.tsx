import { MenuForm } from "@/components/pages/dashboard/restaurants/pages/restaurant/menus/forms/MenuForm";
import { canAccessRestaurant } from "@/features/auth/services";
import { fetchCategories } from "@/services/categories/categories";
import { fetchMenuById } from "@/services/menus/menus";
import { fetchProducts } from "@/services/products/products";
import { notFound, redirect } from "next/navigation";

interface MenuEditProps {
  params: Promise<{ restaurantId: string; menuId: string }>;
}

export default async function MenuEdit({ params }: MenuEditProps) {
  const { restaurantId, menuId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const [categories, products, menu] = await Promise.all([
    fetchCategories(restaurantId),
    fetchProducts(restaurantId),
    fetchMenuById(menuId, restaurantId),
  ]);
  if (!menu) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Modifica menu
      </p>
      <MenuForm
        categories={categories}
        products={products}
        initialData={menu}
        restaurantId={restaurantId}
      />
    </div>
  );
}
