import { ExtraForm } from "@/components/pages/dashboard/restaurants/pages/restaurant/extras/forms/ExtraForm";
import { canAccessRestaurant } from "@/features/auth/services";
import { fetchCategories } from "@/services/categories/categories";
import { redirect } from "next/navigation";

interface ExtraCreateProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function ExtraCreate({ params }: ExtraCreateProps) {
  const { restaurantId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const extraCategories = await fetchCategories(restaurantId, "extra");

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Nuovo supplemento
      </p>
      <ExtraForm
        restaurantId={restaurantId}
        extraCategories={extraCategories}
      />
    </div>
  );
}
