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

interface IngredientsTableProps {
  ingredients: Ingredient[];
  allergens: Allergen[];
}

export default function IngredientsTable({
  ingredients,
  allergens,
}: IngredientsTableProps) {
  return (
    <Table aria-label="Ingredients table">
      <TableHeader>
        <TableColumn>Nome</TableColumn>
        <TableColumn className="hidden lg:table-cell">Categoria</TableColumn>
        <TableColumn className="hidden md:table-cell">Allergeni</TableColumn>
        <TableColumn className="hidden md:table-cell">Stato</TableColumn>
        <TableColumn align="end">Azioni</TableColumn>
      </TableHeader>
      <TableBody emptyContent="Nessun ingrediente trovato">
        {ingredients.map((ingredient) => (
          <TableRow key={ingredient._id}>
            <TableCell>{ingredient.name}</TableCell>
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
                  size="sm"
                  className="bg-content2 border border-default"
                  isIconOnly
                  aria-label="Edit"
                >
                  <Edit2 size={14} />
                </Button>
                <Button size="sm" isIconOnly aria-label="Delete" color="danger">
                  <Trash2 size={14} color="#FFFFFF" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
