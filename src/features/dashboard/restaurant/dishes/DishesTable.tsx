"use client";

import { Dish, Category } from "@/types/models";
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
import { deleteDish, updateDish } from "@/actions/dishes";
import { DropdownItem } from "@heroui/react";
import MoreActions from "@/components/common/MoreActions";
import EmptyState from "@/components/common/EmptyState";
import DeleteModal from "@/components/modals/DeleteModal";
import { useDeleteModal } from "@/hooks/useDeleteModal";

interface DishesTableProps {
  dishes: Dish[];
  dishCategories: Category[];
  restaurantId: string;
}

export default function DishesTable({
  dishes,
  dishCategories,
  restaurantId,
}: DishesTableProps) {
  const pathname = usePathname();
  const {
    isOpen,
    onClose,
    onOpenChange,
    selectedItem,
    isLoading,
    openModal,
    handleConfirm,
  } = useDeleteModal<Dish>(deleteDish, restaurantId);

  const dishCategoriesMap = useMemo(
    () => createCategoriesMap(dishCategories),
    [dishCategories],
  );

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
        <TableBody
          emptyContent={<EmptyState description="Nessun piatto trovato" />}
        >
          {dishes.map((dish) => (
            <TableRow key={dish._id}>
              <TableCell>{dish.name}</TableCell>
              <TableCell className="hidden md:table-cell">
                {dishCategoriesMap[dish.category]?.name || "[N.D]"}
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {dish.description}
              </TableCell>
              <TableCell className="hidden md:table-cell text-right">
                {dish.prices.map((price) => price.value).join(" | ")}
              </TableCell>
              <TableCell>
                <StatusSwitch
                  id={dish._id}
                  status={dish.status}
                  onChange={(id, status) =>
                    updateDish(id, { ...dish, status: status }, restaurantId)
                  }
                />
              </TableCell>
              <TableCell>
                <MoreActions>
                  <DropdownItem
                    key="edit"
                    startContent={<Edit2 size={15} />}
                    as={Link}
                    href={`${pathname}/edit/${dish._id}`}
                  >
                    Modifica
                  </DropdownItem>
                  <DropdownItem
                    key="delete"
                    className="text-danger"
                    color="danger"
                    startContent={<Trash2 size={15} />}
                    onPress={() => openModal(dish)}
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
        title="Elimina piatto"
        itemName={selectedItem?.name ?? "il piatto"}
      />
    </>
  );
}
