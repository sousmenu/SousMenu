"use client";

import Searchbar from "@/components/common/Searchbar";
import { MenuDetailed } from "@/types/models";
import { useState } from "react";
import ProductsList from "./ProductsList";

interface MenuViewProps {
  menu: MenuDetailed;
}

export default function MenuView({ menu }: MenuViewProps) {
  const [searchTerm, setSearchTerm] = useState("");

  function handleSearch(query: string) {
    setSearchTerm(query);
  }

  return (
    <div className="flex flex-col gap-4 bg-background p-4 min-h-svh mx-auto md:rounded-t-2xl md:border md:border-default md:w-[65%] lg:w-[45%]">
      <p className="font-bold text-xl">{menu.name}</p>
      <Searchbar
        handleSearch={handleSearch}
        placeholder="Cerca tra i prodotti"
      />
      <ProductsList products={menu.products} />
    </div>
  );
}
