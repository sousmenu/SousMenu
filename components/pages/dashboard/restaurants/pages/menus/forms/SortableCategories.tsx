"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Category, Product } from "@/types/models";

interface SortableCategoriesProps {
  category: Category;
  products: Product[];
  selectedValues: string[];
  onToggleProduct: (productId: string) => void;
}

export function SortableCategories({
  category,
  products,
  selectedValues,
  onToggleProduct,
}: SortableCategoriesProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: category._id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 50 : "auto",
    position: "relative" as const,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <div className="flex justify-between items-center p-4 border-b border-default">
        <div className="flex flex-col gap-2">
          <p className="text-sm">{category.name}</p>
          <div className="flex gap-2 flex-wrap">
            {products.map((product) => {
              const isActive = selectedValues.includes(product._id);
              
              return (
                <div
                  key={product._id}
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => onToggleProduct(product._id)}
                  className={`relative rounded-xl border cursor-pointer transition-colors select-none ${
                    isActive
                      ? "border-primary bg-primary/20"
                      : "border-default bg-content2 hover:border-foreground/50"
                  }`}
                >
                  <p className="p-2 text-sm">{product.name}</p>
                </div>
              );
            })}
          </div>
        </div>
        <div
          {...attributes}
          {...listeners}
          className="cursor-grab text-foreground/70 touch-none"
        >
          ⠿
        </div>
      </div>
    </div>
  );
}
