"use client";

import StatusChip from "@/components/UI/chips/StatusChip";
import StatusCircle from "@/components/UI/chips/StatusCircle";
import { Dish, Category, Ingredient } from "@/utils/types";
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
import Link from "next/link";
import DeleteDishModal from "../modals/DeleteDishModal";
import { useDisclosure } from "@heroui/modal";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { createDishCategoriesMap, createIngredientsMap } from "@/utils/helpers";

interface DishesTableProps {
  dishes: Dish[];
  ingredients: Ingredient[];
  dishCategories: Category[];
}

export default function DishesTable({
  dishes,
  ingredients,
  dishCategories,
}: DishesTableProps) {
  const pathname = usePathname();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  const ingredientsMap = createIngredientsMap(ingredients);
  const dishCategoriesMap = createDishCategoriesMap(dishCategories);

  const handleDeleteClick = (dish: Dish) => {
    setSelectedDish(dish);
    onOpen();
  };

  return (
    <>
      <Table aria-label="Dishes table">
        <TableHeader>
          <TableColumn>Nome</TableColumn>
          <TableColumn className="hidden md:table-cell">Categoria</TableColumn>
          <TableColumn className="hidden md:table-cell">
            Descrizione
          </TableColumn>
          <TableColumn className="hidden md:table-cell">
            Ingredienti
          </TableColumn>
          <TableColumn className="hidden md:table-cell">Stato</TableColumn>
          <TableColumn className="hidden md:table-cell" align="end">
            Prezzo (€)
          </TableColumn>
          <TableColumn align="end">Azioni</TableColumn>
        </TableHeader>
        <TableBody emptyContent="Nessun piatto trovato">
          {dishes.map((dish) => (
            <TableRow key={dish._id}>
              <TableCell>
                <div className="flex items-center gap-2">
                  <StatusCircle status={dish.status} />
                  {dish.name}
                </div>
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {dishCategoriesMap[dish.category]?.name || "[N.D]"}
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {dish.description}
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {dish.ingredients
                  .map(
                    (ingredient) => ingredientsMap[ingredient]?.name || "[N.D]",
                  )
                  .join(", ")}
              </TableCell>
              <TableCell className="hidden md:table-cell">
                <StatusChip status={dish.status} />
              </TableCell>
              <TableCell className="hidden md:table-cell text-right">
                {dish.prices.map((price) => price.value).join(" | ")}
              </TableCell>
              <TableCell>
                <div className="flex gap-2 justify-end">
                  <Button
                    as={Link}
                    href={`${pathname}/edit/${dish._id}`}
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
                    onPress={() => handleDeleteClick(dish)}
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <DeleteDishModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        dish={selectedDish}
      />
    </>
  );
}
