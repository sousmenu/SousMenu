import ExtrasView from "@/components/pages/dashboard/restaurants/pages/restaurant/extras/ExtrasView";
import { canAccessRestaurant } from "@/features/auth/services";
import { fetchCategories } from "@/services/categories/categories";
import { fetchExtras } from "@/services/products/extras";
import { redirect } from "next/navigation";

interface ExtrasProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function Extras({ params }: ExtrasProps) {
  const { restaurantId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const [extras, extraCategories] = await Promise.all([
    fetchExtras(restaurantId),
    fetchCategories(restaurantId, "extra"),
  ]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Supplementi
      </p>
      <ExtrasView
        extras={extras}
        restaurantId={restaurantId}
        extraCategories={extraCategories}
      />
    </div>
  );
}
