"use client";

import { Category, Product } from "@/types/models";
import { DndContext, closestCenter, DragEndEvent } from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useId, useMemo } from "react";
import { SortableCategories } from "./SortableCategories";
import { createCategoriesMap } from "@/utils/helpers";

type ProductsSelectorProps = {
  categories: Category[];
  products: Product[];
  value?: string[];
  onChange: (products: string[]) => void;
  categoryOrder: string[];
  onCategoryOrderChange: (newOrder: string[]) => void;
};

export function ProductsSelector({
  categories,
  products,
  value = [],
  onChange,
  categoryOrder,
  onCategoryOrderChange,
}: ProductsSelectorProps) {
  const id = useId();

  const groupedProducts = useMemo(() => {
    return products.reduce<Record<string, Product[]>>((acc, product) => {
      if (!acc[product.category]) {
        acc[product.category] = [];
      }
      acc[product.category].push(product);
      return acc;
    }, {});
  }, [products]);

  const handleToggle = (productId: string) => {
    const isSelected = value.includes(productId);
    if (isSelected) {
      onChange(value.filter((id) => id !== productId));
    } else {
      onChange([...value, productId]);
    }
  };

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = categoryOrder.indexOf(active.id as string);
      const newIndex = categoryOrder.indexOf(over.id as string);
      onCategoryOrderChange(arrayMove(categoryOrder, oldIndex, newIndex));
    }
  }

  const categoriesMap = createCategoriesMap(categories);

  return (
    <DndContext
      id={id}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={categoryOrder}
        strategy={verticalListSortingStrategy}
      >
        <div className="flex flex-col">
          {categoryOrder.map((categoryId) => {
            const category = categoriesMap[categoryId];
            const productsInCategory = groupedProducts[categoryId] ?? [];

            if (productsInCategory.length === 0) return null;

            return (
              <SortableCategories
                key={categoryId}
                category={category}
                products={productsInCategory}
                selectedValues={value}
                onToggleProduct={handleToggle}
              />
            );
          })}
        </div>
      </SortableContext>
    </DndContext>
  );
}
