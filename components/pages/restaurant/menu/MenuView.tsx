"use client";

import { Category, Menu, Product } from "@/types/models";
import ProductsList from "./lists/ProductsList";
import Header from "./Header";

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
  return (
    <div className="flex flex-col gap-4 bg-background min-h-svh mx-auto lg:shadow-md lg:rounded-t-2xl lg:border lg:border-default lg:w-[45%] xl:w-[30%]">
      <Header menu={menu} categories={categories} />
      <ProductsList products={products} categories={categories} />
    </div>
  );
}
