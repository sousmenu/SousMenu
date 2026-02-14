"use client";

import { Category, Drink } from "@/types/models";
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
import MoreActions from "@/components/common/MoreActions";
import { DropdownItem } from "@heroui/react";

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
          <TableColumn>Stato</TableColumn>
          <TableColumn align="end">Azioni</TableColumn>
        </TableHeader>
        <TableBody emptyContent="Nessuna bevanda trovata">
          {drinks.map((drink) => (
            <TableRow key={drink._id}>
              <TableCell>{drink.name}</TableCell>
              <TableCell className="hidden md:table-cell">
                {drinkCategoriesMap[drink.category]?.name || "[N.D]"}
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {drink.description}
              </TableCell>
              <TableCell className="hidden md:table-cell text-right">
                {drink.prices.map((price) => price.value).join(" | ")}
              </TableCell>
              <TableCell>
                <StatusSwitch
                  id={drink._id}
                  status={drink.status}
                  onChange={(id, status) =>
                    updateDrink(id, { ...drink, status: status }, restaurantId)
                  }
                />
              </TableCell>
              <TableCell>
                <MoreActions>
                  <DropdownItem
                    key="edit"
                    startContent={<Edit2 size={15} />}
                    as={Link}
                    href={`${pathname}/edit/${drink._id}`}
                  >
                    Modifica
                  </DropdownItem>
                  <DropdownItem
                    key="delete"
                    className="text-danger"
                    color="danger"
                    startContent={<Trash2 size={15} />}
                    onPress={() => handleDeleteClick(drink)}
                  >
                    Elimina
                  </DropdownItem>
                </MoreActions>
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
