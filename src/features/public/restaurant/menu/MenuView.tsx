"use client";

import { Category, Menu, Product } from "@/types/models";
import Header from "./Header";
import { useState } from "react";
import ProductsList from "./ProductsList";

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
    <>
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
    </>
  );
}
