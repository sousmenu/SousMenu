"use client";

import { ALLERGENS } from "@/utils/constants";
import { Category, Ingredient } from "@/utils/types";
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
import DeleteIngredientModal from "../modals/DeleteIngredientModal";
import { useDisclosure } from "@heroui/modal";
import { useState } from "react";
import Link from "next/link";
import StatusChip from "@/components/UI/chips/StatusChip";
import StatusCircle from "@/components/UI/chips/StatusCircle";
import { usePathname } from "next/navigation";
import { createIngredientCategoriesMap } from "@/utils/helpers";

interface IngredientsTableProps {
  ingredients: Ingredient[];
  ingredientCategories: Category[];
}

export default function IngredientsTable({
  ingredients,
  ingredientCategories,
}: IngredientsTableProps) {
  const pathname = usePathname();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [selectedIngredient, setSelectedIngredient] =
    useState<Ingredient | null>(null);

  const ingredientCategoriesMap =
    createIngredientCategoriesMap(ingredientCategories);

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
                  <StatusCircle status={ingredient.status} />
                  {ingredient.name}
                </div>
              </TableCell>
              <TableCell className="hidden lg:table-cell">
                {ingredientCategoriesMap[ingredient.category]?.name || "[N.D]"}
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {ingredient.allergens
                  .map((allergen) => ALLERGENS.get(allergen))
                  .join(", ")}
              </TableCell>
              <TableCell className="hidden md:table-cell">
                <StatusChip status={ingredient.status} />
              </TableCell>
              <TableCell>
                <div className="flex gap-2 justify-end">
                  <Button
                    as={Link}
                    href={`${pathname}/edit/${ingredient._id}`}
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
                    variant="flat"
                    className="border border-danger/30"
                    onPress={() => handleDeleteClick(ingredient)}
                  >
                    <Trash2 size={14} />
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
