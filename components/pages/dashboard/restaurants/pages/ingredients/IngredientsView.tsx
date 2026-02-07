"use client";

import Searchbar from "@/components/common/Searchbar";
import { Button } from "@heroui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import IngredientsTable from "./tables/IngredientsTable";
import { useState } from "react";
import { Category, Ingredient } from "@/types/models";
import { usePathname } from "next/navigation";

interface IngredientsViewProps {
  ingredients: Ingredient[];
  ingredientCategories: Category[];
}

export default function IngredientsView({
  ingredients,
  ingredientCategories,
}: IngredientsViewProps) {
  const pathname = usePathname();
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
          href={`${pathname}/create`}
          isIconOnly
          color="primary"
          className="font-semibold"
        >
          <Plus />
        </Button>
      </div>
      <IngredientsTable
        ingredients={filteredIngredients}
        ingredientCategories={ingredientCategories}
      />
    </>
  );
}
