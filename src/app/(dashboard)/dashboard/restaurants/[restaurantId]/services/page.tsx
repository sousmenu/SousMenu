import ServicesView from "@/features/dashboard/restaurant/services/ServicesView";
import { canAccessRestaurant } from "@/services/auth";
import { fetchCategories } from "@/services/categories";
import { fetchServices } from "@/services/services";
import { redirect } from "next/navigation";

interface ServicesProps {
  params: Promise<{ restaurantId: string }>;
}

export default async function Services({ params }: ServicesProps) {
  const { restaurantId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const [services, serviceCategories] = await Promise.all([
    fetchServices(restaurantId),
    fetchCategories(restaurantId, "service"),
  ]);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-medium text-lg md:text-xl">Servizi</p>
      <ServicesView
        services={services}
        restaurantId={restaurantId}
        serviceCategories={serviceCategories}
      />
    </div>
  );
}
