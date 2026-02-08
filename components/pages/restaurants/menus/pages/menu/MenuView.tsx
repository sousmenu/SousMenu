"use client";

import { Category, MenuDetailed } from "@/types/models";
import ProductsList from "./lists/ProductsList";
import Header from "./Header";
import { useMemo } from "react";

interface MenuViewProps {
  menu: MenuDetailed;
  categories: Category[];
}

export default function MenuView({ menu, categories }: MenuViewProps) {
  const categoriesInMenu = useMemo(() => {
    const ids = new Set(
      menu.products
        .filter((p) => p.type === "dish" || p.type === "drink")
        .map((p) => p.category),
    );
    return categories.filter((c) => ids.has(c._id));
  }, [menu.products, categories]);

  return (
    <div className="flex flex-col bg-background min-h-svh mx-auto md:rounded-t-2xl md:border md:border-default md:w-[65%] lg:w-[45%]">
      <Header menu={menu} categories={categoriesInMenu} />
      <ProductsList products={menu.products} categories={categoriesInMenu} />
    </div>
  );
}
