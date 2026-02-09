"use client";

import StatusChip from "@/components/UI/chips/StatusChip";
import StatusCircle from "@/components/UI/chips/StatusCircle";
import { Category, Drink } from "@/types/models";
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
import { useDisclosure } from "@heroui/modal";
import { useState } from "react";
import { usePathname } from "next/navigation";
import DeleteDrinkModal from "../modals/DeleteDrinkModal";
import { createCategoriesMap } from "@/utils/helpers";
import StatusSwitch from "@/components/common/StatusSwitch";
import { updateDrink } from "@/actions/products/drinks";

interface DrinksTableProps {
  drinks: Drink[];
  drinkCategories: Category[];
  restaurantId: string;
}

export default function DrinksTable({
  drinks,
  drinkCategories,
  restaurantId,
}: DrinksTableProps) {
  const pathname = usePathname();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [selectedDrink, setSelectedDrink] = useState<Drink | null>(null);

  const drinkCategoriesMap = createCategoriesMap(drinkCategories);

  const handleDeleteClick = (drink: Drink) => {
    setSelectedDrink(drink);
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
          <TableColumn className="hidden md:table-cell" align="end">
            Prezzo (€)
          </TableColumn>
          <TableColumn className="hidden md:table-cell">Stato</TableColumn>
          <TableColumn align="end">Azioni</TableColumn>
        </TableHeader>
        <TableBody emptyContent="Nessuna bevanda trovata">
          {drinks.map((drink) => (
            <TableRow key={drink._id}>
              <TableCell>
                <div className="flex items-center gap-2">
                  <StatusCircle status={drink.status} />
                  {drink.name}
                </div>
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {drinkCategoriesMap[drink.category]?.name || "[N.D]"}
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {drink.description}
              </TableCell>
              <TableCell className="hidden md:table-cell text-right">
                {drink.prices.map((price) => price.value).join(" | ")}
              </TableCell>
              <TableCell className="hidden md:table-cell">
                <StatusSwitch
                  id={drink._id}
                  status={drink.status}
                  onChange={(id, status) =>
                    updateDrink(id, { ...drink, status: status }, restaurantId)
                  }
                />
              </TableCell>
              <TableCell>
                <div className="flex gap-2 justify-end">
                  <Button
                    as={Link}
                    href={`${pathname}/edit/${drink._id}`}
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
                    onPress={() => handleDeleteClick(drink)}
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <DeleteDrinkModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        drink={selectedDrink}
      />
    </>
  );
}
