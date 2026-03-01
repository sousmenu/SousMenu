"use client";

import { useEffect, useRef } from "react";
import { Category, Product } from "@/types/models";
import { createCategoriesMap } from "@/utils/helpers";
import DishCard from "../cards/DishCard";
import DrinkCard from "../cards/DrinkCard";
import ServiceCard from "../cards/ServiceCard";
import ExtraCard from "../cards/ExtraCard";

interface ProductsListProps {
  products: Product[];
  categories: Category[];
  onCategoryChange: (categoryId: string) => void;
}

export default function ProductsList({
  products,
  categories,
  onCategoryChange,
}: ProductsListProps) {
  const observerRef = useRef<IntersectionObserver | null>(null);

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

  // Set the categories observer
  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "-15% 0px -75% 0px",
      threshold: 0,
    };

    const callback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          onCategoryChange(entry.target.id);
        }
      });
    };

    observerRef.current = new IntersectionObserver(callback, options);

    categories.forEach((cat) => {
      const element = document.getElementById(cat._id);
      if (element) observerRef.current?.observe(element);
    });

    return () => observerRef.current?.disconnect();
  }, [categories, onCategoryChange]);

  return (
    <div className="flex flex-col pb-4">
      {categories.map((category) => {
        const productsInCategory = groupedProducts[category._id] ?? [];
        return (
          <div key={category._id} id={category._id} className="scroll-mt-32">
            <div className="bg-content2 p-4 pt-8 border-y border-default">
              <p className="font-semibold text-lg">{category.name}</p>
              {category.description && (
                <p className="text-foreground/70 text-sm">
                  {category.description}
                </p>
              )}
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
