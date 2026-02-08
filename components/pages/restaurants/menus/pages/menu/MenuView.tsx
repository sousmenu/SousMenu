"use client";

import { Category, Ingredient, MenuDetailed } from "@/types/models";
import ProductsList from "./lists/ProductsList";
import Header from "./Header";
import { useMemo } from "react";
import { createIngredientsMap } from "@/utils/helpers";

interface MenuViewProps {
  menu: MenuDetailed;
  ingredients: Ingredient[];
  categories: Category[];
}

export default function MenuView({
  menu,
  ingredients,
  categories,
}: MenuViewProps) {
  const categoriesInMenu = useMemo(() => {
    const ids = new Set(
      menu.products
        .filter((p) => p.type === "dish" || p.type === "drink")
        .map((p) => p.category),
    );
    return categories.filter((c) => ids.has(c._id));
  }, [menu.products, categories]);

  const ingredientsMap = createIngredientsMap(ingredients);

  return (
    <div className="flex flex-col bg-background min-h-svh mx-auto md:rounded-t-2xl md:border md:border-default md:w-[65%] lg:w-[45%]">
      <Header menu={menu} categories={categoriesInMenu} />
      <ProductsList
        products={menu.products}
        ingredientsMap={ingredientsMap}
        categories={categoriesInMenu}
      />
    </div>
  );
}
