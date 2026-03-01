import { CategoryForm } from "@/components/pages/dashboard/restaurants/pages/restaurant/categories/forms/CategoryForm";
import { canAccessRestaurant } from "@/features/auth/services";
import { fetchCategoryById } from "@/services/categories/categories";
import { CategoryType } from "@/types/models";
import { CATEGORY_TYPES } from "@/utils/constants";
import { notFound, redirect } from "next/navigation";

interface CategoryEditProps {
  params: Promise<{ restaurantId: string; categoryId: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function CategoryEdit({
  params,
  searchParams,
}: CategoryEditProps) {
  const { restaurantId, categoryId } = await params;
  const { type } = await searchParams;

  const user = await canAccessRestaurant(restaurantId);
  if (!user) redirect("/login");

  const currentType: CategoryType = CATEGORY_TYPES.includes(
    type as CategoryType,
  )
    ? (type as CategoryType)
    : "dish";

  const category = await fetchCategoryById(
    categoryId,
    restaurantId,
    currentType,
  );
  if (!category) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Modifica categoria
      </p>
      <CategoryForm
        initialData={category}
        restaurantId={restaurantId}
        type={currentType}
      />
    </div>
  );
}
