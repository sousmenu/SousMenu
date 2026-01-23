"use client";

import Searchbar from "@/components/common/Searchbar";
import IngredientsTable from "@/components/pages/ingredients/IngredientsTable";
import { DUMMY_INGREDIENTS } from "@/utils/constants";
import { Button } from "@heroui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Ingredients() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredIngredients = DUMMY_INGREDIENTS.filter((ingredient) =>
    ingredient.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  function handleSearch(query: string) {
    setSearchTerm(query);
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Ingredienti
      </p>
      <div className="flex justify-between gap-2">
        <Searchbar
          handleSearch={handleSearch}
          placeholder="Cerca ingredienti"
        />
        <Button
          as={Link}
          href="/dashboard/ingredients/create"
          isIconOnly
          color="primary"
          className="font-semibold"
        >
          <Plus />
        </Button>
      </div>
      <IngredientsTable ingredients={filteredIngredients} />
    </div>
  );
}
