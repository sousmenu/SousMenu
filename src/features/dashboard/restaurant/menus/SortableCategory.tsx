"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Category, Product } from "@/types/models";
import { CheckIcon } from "lucide-react";

interface SortableCategoryProps {
  category: Category;
  products: Product[];
  selectedValues: string[];
  onToggleProduct: (productId: string) => void;
  onToggleCategory: (productIds: string[]) => void;
}

export function SortableCategory({
  category,
  products,
  selectedValues,
  onToggleProduct,
  onToggleCategory,
}: SortableCategoryProps) {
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

  const productIds = products.map((p) => p._id);
  const isAllSelected = productIds.every((id) => selectedValues.includes(id));
  const selectedInCategory = selectedValues.filter((id) =>
    products.some((p) => p._id === id),
  );

  return (
    <div ref={setNodeRef} style={style}>
      <div className="p-4 pb-0 flex justify-between items-center">
        <p className="text-sm">{category.name}</p>
        <div
          className={`w-4 h-4 flex justify-center items-center rounded-full border cursor-pointer hover:bg-primary/10 transition-colors ${isAllSelected ? "bg-primary/20 border-primary" : "bg-background border-foreground/50"}`}
          onClick={() => onToggleCategory(productIds)}
        >
          {isAllSelected && <CheckIcon size={10} color="#f16d34" />}
        </div>
      </div>
      <div className="flex gap-4 justify-between items-center p-4 border-b border-default">
        <div className="flex flex-col gap-2">
          <div className="flex gap-2 flex-wrap">
            {products.map((product) => {
              const isActive = selectedValues.includes(product._id);

              const localIndex = isActive
                ? selectedInCategory.indexOf(product._id) + 1
                : null;

              return (
                <div
                  key={product._id}
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => onToggleProduct(product._id)}
                  className={`relative rounded-2xl border cursor-pointer transition-colors select-none ${
                    isActive
                      ? "border-primary bg-primary/20"
                      : "border-default bg-content2 hover:border-foreground/50"
                  }`}
                >
                  {isActive && (
                    <span className="absolute -top-2 -right-2 text-xs bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center">
                      {localIndex}
                    </span>
                  )}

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
