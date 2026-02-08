"use client";

import { Category, Dish, Drink, Ingredient, Product } from "@/types/models";
import { createCategoriesMap } from "@/utils/helpers";
import DishCard from "../cards/DishCard";
import DrinkCard from "../cards/DrinkCard";
import ServiceCard from "../cards/ServiceCard";
import ExtraCard from "../cards/ExtraCard";

interface ProductsListProps {
  products: Product[];
  ingredientsMap: Record<string, Ingredient>;
  categories: Category[];
}

export default function ProductsList({
  products,
  ingredientsMap,
  categories,
}: ProductsListProps) {
  const categoriesMap = createCategoriesMap(categories);
  const groupedProducts: { [key: string]: Product[] } = products.reduce(
    (acc, product) => {
      const categoryName = getCategoryName(product, categoriesMap);

      if (!acc[categoryName]) acc[categoryName] = [];
      acc[categoryName].push(product);

      return acc;
    },
    {} as { [key: string]: Product[] },
  );

  return (
    <div className="flex flex-col pb-4">
      {Object.entries(groupedProducts).map(([category, products]) => (
        <div key={category}>
          <div className="bg-content2 p-4 pt-8 border-y border-default">
            <p className="font-semibold text-xl">{category}</p>
          </div>
          <div className="flex flex-col divide-y-1 divide-default">
            {products.map((product) => renderProduct(product, ingredientsMap))}
          </div>
        </div>
      ))}
    </div>
  );
}

function renderProduct(
  product: Product,
  ingredientsMap: Record<string, Ingredient>,
) {
  switch (product.type) {
    case "dish":
      return (
        <DishCard
          key={product._id}
          dish={product}
          ingredientsMap={ingredientsMap}
        />
      );
    case "drink":
      return <DrinkCard key={product._id} drink={product} />;
    case "extra":
      return <ExtraCard key={product._id} extra={product} />;
    case "service":
      return <ServiceCard key={product._id} service={product} />;
    default:
      return null;
  }
}

function getCategoryName(
  product: Product,
  categoriesMap: Record<string, Category>,
): string {
  if ("category" in product) {
    const category = categoriesMap[product.category];
    return category ? category.name : "Senza categoria";
  }

  if (product.type === "service") return "Servizi";
  if (product.type === "extra") return "Extra";

  return "Senza categoria";
}
