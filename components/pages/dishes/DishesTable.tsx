"use client";

import DishesStatusChip from "@/components/UI/chips/DishesStatusChip";
import { DISH_CATEGORIES } from "@/utils/constants";
import { Dish } from "@/utils/types";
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

interface DishesTableProps {
  dishes: Dish[];
}

export default function DishesTable({ dishes }: DishesTableProps) {
  return (
    <Table aria-label="Dishes table">
      <TableHeader>
        <TableColumn>Nome</TableColumn>
        <TableColumn>Categoria</TableColumn>
        <TableColumn className="hidden md:table-cell">Ingredienti</TableColumn>
        <TableColumn className="hidden md:table-cell">Stato</TableColumn>
        <TableColumn className="hidden md:table-cell" align="end">
          Prezzo
        </TableColumn>
        <TableColumn align="end">Azioni</TableColumn>
      </TableHeader>
      <TableBody emptyContent="Nessun piatto trovato">
        {dishes.map((dish) => (
          <TableRow key={dish.id}>
            <TableCell>{dish.name}</TableCell>
            <TableCell>
              {DISH_CATEGORIES.find((cat) => cat.code === dish.category)?.label}
            </TableCell>
            <TableCell className="hidden md:table-cell">
              {dish.ingredients.map((ingredient) => ingredient.name).join(", ")}
            </TableCell>
            <TableCell className="hidden md:table-cell">
              <DishesStatusChip status={dish.status} />
            </TableCell>
            <TableCell className="hidden md:table-cell text-right">
              {dish.price} €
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
