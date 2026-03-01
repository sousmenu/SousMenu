import { DishForm } from "@/components/pages/dashboard/restaurants/pages/restaurant/dishes/forms/DishForm";
import { ServiceForm } from "@/components/pages/dashboard/restaurants/pages/restaurant/services/forms/ServiceForm";
import { canAccessRestaurant } from "@/features/auth/services";
import { fetchCategories } from "@/services/categories/categories";
import { redirect } from "next/navigation";

interface ServicesCreateProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function ServicesCreate({ params }: ServicesCreateProps) {
  const { restaurantId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const serviceCategories = await fetchCategories(restaurantId, "service");

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Nuovo servizio
      </p>
      <ServiceForm
        restaurantId={restaurantId}
        serviceCategories={serviceCategories}
      />
    </div>
  );
}
