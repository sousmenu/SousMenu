import { MenuForm } from "@/components/pages/dashboard/restaurants/pages/menus/forms/MenuForm";
import { auth } from "@/lib/auth";
import { fetchDishCategories, fetchDishes } from "@/services/dishes";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function MenusCreate() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const [dishCategories, dishes] = await Promise.all([
    fetchDishCategories(),
    fetchDishes(),
  ]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">Nuovo Menu</p>
      <MenuForm dishCategories={dishCategories} dishes={dishes} />
    </div>
  );
}
