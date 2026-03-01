import { CategoryForm } from "@/components/pages/dashboard/restaurants/pages/restaurant/categories/forms/CategoryForm";
import { canAccessRestaurant } from "@/features/auth/services";
import { CategoryType } from "@/types/models";
import { CATEGORY_TYPES } from "@/utils/constants";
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

  const currentType: CategoryType = CATEGORY_TYPES.includes(
    type as CategoryType,
  )
    ? (type as CategoryType)
    : "dish";

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Nuova categoria
      </p>
      <CategoryForm restaurantId={restaurantId} type={currentType} />
    </div>
  );
}
