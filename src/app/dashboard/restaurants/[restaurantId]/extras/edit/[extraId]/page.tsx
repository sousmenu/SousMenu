import { ExtraForm } from "@/components/pages/dashboard/restaurants/pages/restaurant/extras/forms/ExtraForm";
import { canAccessRestaurant } from "@/features/auth/services";
import { fetchCategories } from "@/services/categories/categories";
import { fetchExtraById } from "@/services/products/extras";
import { notFound, redirect } from "next/navigation";

interface ExtraEditProps {
  params: Promise<{ restaurantId: string; extraId: string }>;
}

export default async function ExtraEdit({ params }: ExtraEditProps) {
  const { restaurantId, extraId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const [extra, extraCategories] = await Promise.all([
    fetchExtraById(extraId, restaurantId),
    fetchCategories(restaurantId, "extra"),
  ]);
  if (!extra) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Modifica supplemento
      </p>
      <ExtraForm
        extraCategories={extraCategories}
        initialData={extra}
        restaurantId={restaurantId}
      />
    </div>
  );
}
