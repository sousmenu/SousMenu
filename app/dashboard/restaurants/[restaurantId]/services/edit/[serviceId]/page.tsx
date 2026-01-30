import { DishForm } from "@/components/pages/dashboard/restaurants/pages/dishes/forms/DishForm";
import { ServiceForm } from "@/components/pages/dashboard/restaurants/pages/services/forms/ServiceForm";
import { canAccessRestaurant } from "@/services/auth";
import { fetchDishById, fetchDishCategories } from "@/services/dishes";
import { fetchIngredients } from "@/services/ingredients";
import { fetchServiceById } from "@/services/services";
import { notFound, redirect } from "next/navigation";

interface ServiceEditProps {
  params: Promise<{ restaurantId: string; serviceId: string }>;
}

export default async function ServiceEdit({ params }: ServiceEditProps) {
  const { restaurantId, serviceId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const service = await fetchServiceById(serviceId, restaurantId);
  if (!service) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Modifica servizio
      </p>
      <ServiceForm initialData={service} restaurantId={restaurantId} />
    </div>
  );
}
