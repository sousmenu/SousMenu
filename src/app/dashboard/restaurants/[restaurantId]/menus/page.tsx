import MenusView from "@/components/pages/dashboard/restaurants/pages/restaurant/menus/MenusView";
import { canAccessRestaurant } from "@/features/auth/services";
import { fetchOrderedMenus } from "@/services/menus/menus";
import { fetchRestaurantById } from "@/services/restaurants/restaurants";
import { redirect } from "next/navigation";

interface MenusProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function Menus({ params }: MenusProps) {
  const { restaurantId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const [menus, restaurant] = await Promise.all([
    fetchOrderedMenus(restaurantId),
    fetchRestaurantById(restaurantId),
  ]);
  if (!restaurant) redirect("/dashboard/restaurants");

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">Menu</p>
      <MenusView
        menus={menus}
        restaurantId={restaurantId}
        restaurantSlug={restaurant.slug}
      />
    </div>
  );
}
