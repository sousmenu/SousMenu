"use client";

import { Category, Menu, Product } from "@/types/models";
import ProductsList from "./lists/ProductsList";
import Header from "./Header";
import { useState } from "react";

interface MenuViewProps {
  menu: Menu;
  categories: Category[];
  products: Product[];
}

export default function MenuView({
  menu,
  categories,
  products,
}: MenuViewProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(
    categories[0]?._id || null,
  );

  return (
    <div className="flex flex-col bg-background min-h-svh mx-auto lg:shadow-md lg:rounded-t-2xl lg:border lg:border-default lg:w-[45%] xl:w-[30%]">
      <Header
        menu={menu}
        categories={categories}
        activeCategory={activeCategory}
      />
      <ProductsList
        products={products}
        categories={categories}
        onCategoryChange={setActiveCategory}
      />
    </div>
  );
}
