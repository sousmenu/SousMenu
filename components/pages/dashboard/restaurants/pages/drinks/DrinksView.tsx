"use client";

import Searchbar from "@/components/common/Searchbar";
import { Button } from "@heroui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Category, Drink } from "@/types/models";
import { usePathname } from "next/navigation";
import DrinksTable from "./tables/DrinksTable";

interface DrinksViewProps {
  drinks: Drink[];
  drinkCategories: Category[];
  restaurantId: string;
}

export default function DrinksView({
  drinks,
  drinkCategories,
  restaurantId,
}: DrinksViewProps) {
  const pathname = usePathname();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDrinks = drinks.filter((drink) =>
    drink.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  function handleSearch(query: string) {
    setSearchTerm(query);
  }

  return (
    <>
      <div className="flex justify-between gap-2">
        <Searchbar handleSearch={handleSearch} placeholder="Cerca bevande" />
        <Button
          as={Link}
          href={`${pathname}/create`}
          isIconOnly
          color="primary"
          className="font-semibold"
        >
          <Plus />
        </Button>
      </div>
      <DrinksTable
        drinkCategories={drinkCategories}
        drinks={filteredDrinks}
        restaurantId={restaurantId}
      />
    </>
  );
}
