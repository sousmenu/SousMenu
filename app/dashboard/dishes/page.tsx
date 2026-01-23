"use client";

import Searchbar from "@/components/common/Searchbar";
import DishesTable from "@/components/pages/dishes/DishesTable";
import { DUMMY_DISHES } from "@/utils/constants";
import { Button } from "@heroui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Dishes() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDishes = DUMMY_DISHES.filter((dish) =>
    dish.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  function handleSearch(query: string) {
    setSearchTerm(query);
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">Piatti</p>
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
      <DishesTable dishes={filteredDishes} />
    </div>
  );
}
