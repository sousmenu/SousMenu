import { CategoriesForm } from "@/components/pages/dashboard/restaurants/pages/categories/forms/CategoriesForm";
import { canAccessRestaurant } from "@/services/auth/auth";
import { redirect } from "next/navigation";

interface CategoriesCreateProps {
  params: Promise<{ restaurantId: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function CategoriesCreate({
  params,
  searchParams,
}: CategoriesCreateProps) {
  const { restaurantId } = await params;
  const { type } = await searchParams;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  let currentType = type as "dish" | "drink" | "ingredient";
  if (!currentType || (currentType != "drink" && currentType != "ingredient"))
    currentType = "dish";

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Nuova categoria
      </p>
      <CategoriesForm restaurantId={restaurantId} type={currentType} />
    </div>
  );
}
