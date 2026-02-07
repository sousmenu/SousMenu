import { ExtraForm } from "@/components/pages/dashboard/restaurants/pages/extras/forms/ExtraForm";
import { canAccessRestaurant } from "@/services/auth/auth";
import { fetchExtraById } from "@/services/products/extras";
import { notFound, redirect } from "next/navigation";

interface ExtraEditProps {
  params: Promise<{ restaurantId: string; extraId: string }>;
}

export default async function ExtraEdit({ params }: ExtraEditProps) {
  const { restaurantId, extraId } = await params;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const extra = await fetchExtraById(extraId, restaurantId);
  if (!extra) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Modifica supplemento
      </p>
      <ExtraForm initialData={extra} restaurantId={restaurantId} />
    </div>
  );
}
