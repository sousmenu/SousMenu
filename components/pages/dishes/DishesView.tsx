"use client";

import Searchbar from "@/components/common/Searchbar";
import { Button } from "@heroui/react";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Dish, Ingredient } from "@/utils/types";
import DishesTable from "./tables/DishesTable";

interface DishesViewProps {
  dishes: Dish[];
  ingredientsMap: Map<string, Ingredient>;
}

export default function DishesView({ dishes, ingredientsMap }: DishesViewProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDishes = dishes.filter((dish) =>
    dish.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  function handleSearch(query: string) {
    setSearchTerm(query);
  }

  return (
    <>
      <div className="flex justify-between gap-2">
        <Searchbar handleSearch={handleSearch} placeholder="Cerca piatti" />
        <Button
          as={Link}
          href="/dashboard/dishes/create"
          isIconOnly
          color="primary"
          className="font-semibold"
        >
          <Plus />
        </Button>
      </div>
      <DishesTable dishes={filteredDishes} ingredientsMap={ingredientsMap}/>
    </>
  );
}
