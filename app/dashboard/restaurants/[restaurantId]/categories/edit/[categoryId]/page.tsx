import { CategoriesForm } from "@/components/pages/dashboard/restaurants/pages/categories/forms/CategoriesForm";
import { canAccessRestaurant } from "@/services/auth/auth";
import { fetchCategoryById } from "@/services/categories/categories";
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

  const currentType = (type as "dish" | "drink") || "dish";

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
      <CategoriesForm
        initialData={category}
        restaurantId={restaurantId}
        type={currentType}
      />
    </div>
  );
}
