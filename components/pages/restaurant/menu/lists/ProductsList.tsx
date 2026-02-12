"use client";

import { Category, Product } from "@/types/models";
import { createCategoriesMap } from "@/utils/helpers";
import DishCard from "../cards/DishCard";
import DrinkCard from "../cards/DrinkCard";
import ServiceCard from "../cards/ServiceCard";
import ExtraCard from "../cards/ExtraCard";

interface ProductsListProps {
  products: Product[];
  categories: Category[];
}

export default function ProductsList({
  products,
  categories,
}: ProductsListProps) {
  const categoriesMap = createCategoriesMap(categories);
  const groupedProducts: { [key: string]: Product[] } = products.reduce(
    (acc, product) => {
      const categoryId = categoriesMap[product.category]._id;

      if (!acc[categoryId]) acc[categoryId] = [];
      acc[categoryId].push(product);

      return acc;
    },
    {} as { [key: string]: Product[] },
  );

  return (
    <div className="flex flex-col pb-4">
      {categories.map((category) => {
        const productsInCategory = groupedProducts[category._id] ?? [];
        if (productsInCategory.length == 0) return null;

        return (
          <div key={category._id}>
            <div className="bg-content2 p-4 pt-8 border-y border-default">
              <p className="font-semibold text-lg">{category.name}</p>
            </div>
            <div className="flex flex-col divide-y-1 divide-default px-4">
              {productsInCategory.map((product) => renderProduct(product))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function renderProduct(product: Product) {
  switch (product.type) {
    case "dish":
      return <DishCard key={product._id} dish={product} />;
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
