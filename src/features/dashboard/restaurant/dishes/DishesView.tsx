"use client";

import Searchbar from "@/components/common/Searchbar";
import { Button } from "@heroui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Dish, Category } from "@/types/models";
import DishesTable from "./DishesTable";
import { usePathname } from "next/navigation";

interface DishesViewProps {
  dishes: Dish[];
  dishCategories: Category[];
  restaurantId: string;
}

export default function DishesView({
  dishes,
  dishCategories,
  restaurantId,
}: DishesViewProps) {
  const pathname = usePathname();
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
          href={`${pathname}/create`}
          startContent={<Plus size={16} />}
          color="primary"
          radius="lg"
        >
          Crea
        </Button>
      </div>
      <DishesTable
        dishes={filteredDishes}
        dishCategories={dishCategories}
        restaurantId={restaurantId}
      />
    </>
  );
}
