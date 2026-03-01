import MenuView from "@/components/pages/restaurant/menu/MenuView";
import QRFloating from "@/features/restaurant/components/QRFloating";
import { fetchOrderedCategories } from "@/services/categories/categories";
import { fetchMenuById } from "@/services/menus/menus";
import { fetchProductsByMenu } from "@/services/products/products";
import { fetchRestaurantBySlug } from "@/features/restaurants/services";
import { redirect } from "next/navigation";

interface RestaurantMenuProps {
  params: Promise<{ restaurantSlug: string; menuId: string }>;
}

export default async function RestaurantMenu({ params }: RestaurantMenuProps) {
  const { restaurantSlug, menuId } = await params;

  const restaurant = await fetchRestaurantBySlug(restaurantSlug);
  if (!restaurant) redirect("/");

  const [menu, categories] = await Promise.all([
    fetchMenuById(menuId, restaurant._id),
    fetchOrderedCategories(menuId, restaurant._id),
  ]);
  if (!menu || !menu.status) redirect(`/${restaurant.slug}`);

  const products = await fetchProductsByMenu(menu, restaurant._id, {
    status: true,
  });

  // Filter only the categories used for this menu
  const categoriesInMenu = new Set(products.map((p) => p.category));
  const filteredCategories = categories.filter((category) =>
    categoriesInMenu.has(category._id),
  );

  return (
    <div className="bg-content2 lg:pt-8">
      <MenuView
        menu={menu}
        categories={filteredCategories}
        products={products}
      />
      <QRFloating restaurantSlug={restaurant.slug} />
    </div>
  );
}
