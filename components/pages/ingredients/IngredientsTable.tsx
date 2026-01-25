"use client";

import IngredientStatusChip from "@/components/UI/chips/IngredientStatusChip";
import { INGREDIENT_CATEGORIES } from "@/utils/constants";
import { Allergen, Ingredient } from "@/utils/types";
import { Button } from "@heroui/button";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
} from "@heroui/table";
import { Edit2, Trash2 } from "lucide-react";
import DeleteIngredientModal from "./DeleteIngredientModal";
import { useDisclosure } from "@heroui/react";
import { useState } from "react";
import Link from "next/link";

interface IngredientsTableProps {
  ingredients: Ingredient[];
  allergens: Allergen[];
}

export default function IngredientsTable({
  ingredients,
  allergens,
}: IngredientsTableProps) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [selectedIngredient, setSelectedIngredient] =
    useState<Ingredient | null>(null);

  const handleDeleteClick = (ingredient: Ingredient) => {
    setSelectedIngredient(ingredient);
    onOpen();
  };

  return (
    <>
      <Table aria-label="Ingredients table">
        <TableHeader>
          <TableColumn className="md:rounded-l-xl">Nome</TableColumn>
          <TableColumn className="hidden lg:table-cell">Categoria</TableColumn>
          <TableColumn className="hidden md:table-cell">Allergeni</TableColumn>
          <TableColumn className="hidden md:table-cell">Stato</TableColumn>
          <TableColumn align="end">Azioni</TableColumn>
        </TableHeader>
        <TableBody emptyContent="Nessun ingrediente trovato">
          {ingredients.map((ingredient) => (
            <TableRow key={ingredient._id}>
              <TableCell>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 opacity-70 rounded-full md:hidden ${ingredient.status ? "bg-success" : "bg-danger"}`}
                  />
                  {ingredient.name}
                </div>
              </TableCell>
              <TableCell className="hidden lg:table-cell">
                {
                  INGREDIENT_CATEGORIES.find(
                    (cat) => cat.code === ingredient.category,
                  )?.label
                }
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {ingredient.allergens &&
                  ingredient.allergens
                    .map((id) => allergens.find((a) => a._id == id)?.label)
                    .join(", ")}
              </TableCell>
              <TableCell className="hidden md:table-cell">
                <IngredientStatusChip status={ingredient.status} />
              </TableCell>
              <TableCell>
                <div className="flex gap-2 justify-end">
                  <Button
                    as={Link}
                    href={`/dashboard/ingredients/edit/${ingredient._id}`}
                    size="sm"
                    className="bg-content2 border border-default"
                    isIconOnly
                    aria-label="Edit"
                  >
                    <Edit2 size={14} />
                  </Button>
                  <Button
                    size="sm"
                    isIconOnly
                    aria-label="Delete"
                    color="danger"
                    onPress={() => handleDeleteClick(ingredient)}
                  >
                    <Trash2 size={14} color="#EEEEEE" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <DeleteIngredientModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        ingredient={selectedIngredient}
      />
    </>
  );
}
