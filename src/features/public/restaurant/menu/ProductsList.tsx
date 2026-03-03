"use client";

import { Category, Product } from "@/types/models";
import { createCategoriesMap } from "@/utils/helpers";
import { useInView } from "react-intersection-observer";
import ProductCard from "./ProductCard";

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
  const categoriesMap = createCategoriesMap(categories);

  const groupedProducts = products.reduce(
    (acc, product) => {
      const categoryId = categoriesMap[product.category]._id;
      if (!acc[categoryId]) acc[categoryId] = [];
      acc[categoryId].push(product);
      return acc;
    },
    {} as { [key: string]: Product[] },
  );

  return (
    <div className="flex flex-col">
      {categories.map((category) => (
        <CategorySection
          key={category._id}
          category={category}
          products={groupedProducts[category._id] ?? []}
          onInView={onCategoryChange}
        />
      ))}
    </div>
  );
}

interface CategorySectionProps {
  category: Category;
  products: Product[];
  onInView: (categoryId: string) => void;
}

export function CategorySection({
  category,
  products,
  onInView,
}: CategorySectionProps) {
  const { ref } = useInView({
    rootMargin: "-110px 0px -80% 0px",
    threshold: 0,
    onChange: (inView) => {
      if (inView) onInView(category._id);
    },
  });

  return (
    <div ref={ref} id={category._id}>
      <div className="bg-content2 p-4 pt-8 border-y border-default">
        <p className="font-semibold text-lg">{category.name}</p>
        {category.description && (
          <p className="text-default-600 text-sm">{category.description}</p>
        )}
      </div>
      <div className="flex flex-col divide-y-1 divide-default px-4">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}
