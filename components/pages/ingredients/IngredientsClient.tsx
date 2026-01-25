"use client";

import Searchbar from "@/components/common/Searchbar";
import { Button } from "@heroui/react";
import { Plus } from "lucide-react";
import Link from "next/link";
import IngredientsTable from "./IngredientsTable";
import { useState } from "react";
import { Allergen, Ingredient } from "@/utils/types";

interface IngredientsClientProps {
  ingredients: Ingredient[];
  allergens: Allergen[];
}

export default function IngredientsClient({
  ingredients,
  allergens,
}: IngredientsClientProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredIngredients = ingredients.filter((ingredient) =>
    ingredient.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  function handleSearch(query: string) {
    setSearchTerm(query);
  }

  return (
    <>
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
      <IngredientsTable
        ingredients={filteredIngredients}
        allergens={allergens}
      />
    </>
  );
}
