"use client";

import IngredientStatusChip from "@/components/UI/chips/IngredientStatusChip";
import { Ingredient } from "@/utils/types";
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
}

export default function IngredientsTable({
  ingredients,
}: IngredientsTableProps) {
  return (
    <Table aria-label="Ingredients table">
      <TableHeader>
        <TableColumn>Nome</TableColumn>
        <TableColumn>Categoria</TableColumn>
        <TableColumn>Allergeni</TableColumn>
        <TableColumn>Stato</TableColumn>
        <TableColumn align="end">Azioni</TableColumn>
      </TableHeader>
      <TableBody emptyContent="Nessun ingrediente trovato">
        {ingredients.map((ingredient) => (
          <TableRow key={ingredient.id}>
            <TableCell>{ingredient.name}</TableCell>
            <TableCell>{ingredient.category}</TableCell>
            <TableCell>{ingredient.allergens}</TableCell>
            <TableCell>
              <IngredientStatusChip status={ingredient.status} />
            </TableCell>
            <TableCell>
              <div className="flex gap-2 justify-end">
                <Button size="sm" isIconOnly aria-label="Edit" >
                  <Edit2 size={14} />
                </Button>
                <Button size="sm" isIconOnly aria-label="Delete" color="danger">
                  <Trash2 size={14} color="#FFFFFF"/>
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
