"use client";

import { Category, Menu } from "@/types/models";
import { Button } from "@heroui/button";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

interface HeaderProps {
  menu: Menu;
  categories: Category[];
  activeCategory: string | null;
}

export default function Header({
  menu,
  categories,
  activeCategory,
}: HeaderProps) {
  const router = useRouter();

  const handleScrollToCategory = (categoryId: string) => {
    const element = document.getElementById(categoryId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="sticky top-0 flex flex-col gap-4 py-4 bg-background border-b border-default lg:rounded-t-2xl">
      <div className="flex gap-2 items-center px-4 pb-0">
        <ArrowLeft onClick={() => router.back()} className="cursor-pointer" />
        <p className="font-semibold text-lg">{menu.name}</p>
      </div>
      <div className="flex gap-2 overflow-auto px-4">
        {categories.map((category) => {
          const isActive = category._id === activeCategory;

          return (
            <Button
              key={category._id}
              className="px-4 py-1 rounded-full shrink-0"
              onPress={() => handleScrollToCategory(category._id)}
              size="sm"
              variant="flat"
              color={isActive ? "primary" : "default"}
            >
              <p className="text-nowrap text-sm">{category.name}</p>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
