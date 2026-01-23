"use client";

import Searchbar from "@/components/common/Searchbar";
import IngredientsTable from "@/components/pages/ingredients/IngredientsTable";
import { Ingredient } from "@/utils/types";
import { Button } from "@heroui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const DUMMY_INGREDIENTS: Ingredient[] = [
  {
    id: "1",
    name: "Pomodoro",
    category: "Verdura",
    allergens: "-",
    status: "available",
  },
  {
    id: "2",
    name: "Mozzarella",
    category: "Formaggi",
    allergens: "Latte",
    status: "unavailable",
  },
  {
    id: "3",
    name: "Basilico",
    category: "Erbe",
    allergens: "-",
    status: "available",
  },
  {
    id: "4",
    name: "Farina",
    category: "Cereali",
    allergens: "Glutine",
    status: "available",
  },
  {
    id: "5",
    name: "Olio d'oliva",
    category: "Oli",
    allergens: "-",
    status: "available",
  },
];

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
        <Button as={Link} href="/ingredients/create" isIconOnly color="primary" className="font-semibold">
          <Plus />
        </Button>
      </div>
      <IngredientsTable ingredients={filteredIngredients} />
    </div>
  );
}
