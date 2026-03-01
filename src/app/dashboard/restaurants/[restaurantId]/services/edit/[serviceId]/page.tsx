import { ServiceForm } from "@/components/pages/dashboard/restaurants/pages/restaurant/services/forms/ServiceForm";
import { canAccessRestaurant } from "@/features/auth/services";
import { fetchCategories } from "@/services/categories/categories";
import { fetchServiceById } from "@/services/products/services";
import { notFound, redirect } from "next/navigation";

interface ServiceEditProps {
  params: Promise<{ restaurantId: string; serviceId: string }>;
}

export default async function ServiceEdit({ params }: ServiceEditProps) {
  const { restaurantId, serviceId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const [service, serviceCategories] = await Promise.all([
    fetchServiceById(serviceId, restaurantId),
    fetchCategories(restaurantId, "service"),
  ]);
  if (!service) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Modifica servizio
      </p>
      <ServiceForm
        serviceCategories={serviceCategories}
        initialData={service}
        restaurantId={restaurantId}
      />
    </div>
  );
}
