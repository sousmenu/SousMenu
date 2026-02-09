import MenusView from "@/components/pages/dashboard/restaurants/pages/menus/MenusView";
import { canAccessRestaurant } from "@/services/auth/auth";
import { fetchOrderedMenus } from "@/services/menus/menus";
import { fetchProducts } from "@/services/products/products";
import { fetchRestaurantById } from "@/services/restaurants/restaurants";
import { redirect } from "next/navigation";

interface MenusProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function Menus({ params }: MenusProps) {
  const { restaurantId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const [menus, products, restaurant] = await Promise.all([
    fetchOrderedMenus(restaurantId),
    fetchProducts(restaurantId),
    fetchRestaurantById(restaurantId)
  ]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">Menu</p>
      <MenusView
        menus={menus}
        products={products}
        restaurantId={restaurantId}
        restaurantSlug={restaurant!.slug}
      />
    </div>
  );
}
