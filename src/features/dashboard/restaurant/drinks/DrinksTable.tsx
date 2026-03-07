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
import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { createCategoriesMap } from "@/utils/helpers";
import StatusSwitch from "@/components/forms/StatusSwitch";
import { deleteDrink, updateDrink } from "@/actions/drinks";
import MoreActions from "@/components/common/MoreActions";
import { DropdownItem } from "@heroui/react";
import EmptyState from "@/components/common/EmptyState";
import DeleteModal from "@/components/modals/DeleteModal";
import { useDeleteModal } from "@/hooks/useDeleteModal";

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
  const {
    isOpen,
    onClose,
    onOpenChange,
    selectedItem,
    isLoading,
    openModal,
    handleConfirm,
  } = useDeleteModal<Drink>(deleteDrink, restaurantId);

  const drinkCategoriesMap = useMemo(
    () => createCategoriesMap(drinkCategories),
    [drinkCategories],
  );

  return (
    <>
      <Table aria-label="Tabella bevande">
        <TableHeader>
          <TableColumn>Nome</TableColumn>
          <TableColumn className="hidden md:table-cell">Categoria</TableColumn>
          <TableColumn className="hidden md:table-cell text-right">
            Prezzo (€)
          </TableColumn>
          <TableColumn>Stato</TableColumn>
          <TableColumn align="end">Azioni</TableColumn>
        </TableHeader>
        <TableBody
          emptyContent={<EmptyState description="Nessuna bevanda trovata" />}
        >
          {drinks.map((drink) => (
            <TableRow key={drink._id}>
              <TableCell>{drink.name}</TableCell>
              <TableCell className="hidden md:table-cell">
                {drinkCategoriesMap[drink.category]?.name || "[N.D]"}
              </TableCell>
              <TableCell className="hidden md:table-cell text-right">
                {drink.prices.map((p) => p.value).join(" | ")}
              </TableCell>
              <TableCell>
                <StatusSwitch
                  id={drink._id}
                  status={drink.status}
                  onChange={(id, status) =>
                    updateDrink(id, { ...drink, status }, restaurantId)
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
                    onPress={() => openModal(drink)}
                  >
                    Elimina
                  </DropdownItem>
                </MoreActions>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <DeleteModal
        isOpen={isOpen}
        onClose={onClose}
        onOpenChange={onOpenChange}
        onConfirm={handleConfirm}
        isLoading={isLoading}
        title="Elimina bevanda"
        itemName={selectedItem?.name ?? "la bevanda"}
      />
    </>
  );
}
