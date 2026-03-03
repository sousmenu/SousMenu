"use client";

import { Category, Menu } from "@/types/models";
import { Button } from "@heroui/button";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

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
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeCategory && scrollRef.current) {
      const activeBtn = document.getElementById(`btn-${activeCategory}`);

      if (activeBtn) {
        activeBtn.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
      }
    }
  }, [activeCategory]);

  const handleScrollToCategory = (categoryId: string) => {
    const element = document.getElementById(categoryId);

    if (element) {
      const offset = 110;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="sticky top-0 z-50 flex flex-col gap-4 py-4 bg-background border-b border-default lg:rounded-t-2xl">
      <div className="flex gap-2 items-center px-4">
        <ArrowLeft onClick={() => router.back()} className="cursor-pointer" />
        <p className="font-semibold text-lg">{menu.name}</p>
      </div>
      <div
        ref={scrollRef}
        className="flex gap-2 overflow-auto px-4"
      >
        {categories.map((category) => (
          <Button
            key={category._id}
            id={`btn-${category._id}`}
            className={`px-4 py-1 rounded-full shrink-0 transition-colors text-nowrap text-sm ${
              category._id === activeCategory ? "bg-primary text-white" : ""
            }`}
            onPress={() => handleScrollToCategory(category._id)}
            size="sm"
            variant={category._id === activeCategory ? "solid" : "flat"}
          >
            {category.name}
          </Button>
        ))}
      </div>
    </div>
  );
}
