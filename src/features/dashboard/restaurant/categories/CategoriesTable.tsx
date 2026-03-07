"use client";

import { Category, CategoryType } from "@/types/models";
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
import { usePathname } from "next/navigation";
import MoreActions from "@/components/common/MoreActions";
import { DropdownItem } from "@heroui/react";
import EmptyState from "@/components/common/EmptyState";
import { useDeleteModal } from "@/hooks/useDeleteModal";
import { deleteCategory } from "@/actions/categories";
import DeleteModal from "@/components/modals/DeleteModal";

interface CategoriesTableProps {
  restaurantId: string;
  categories: Category[];
  type: CategoryType;
}

export default function CategoriesTable({
  restaurantId,
  categories,
  type,
}: CategoriesTableProps) {
  const pathname = usePathname();
  const {
    isOpen,
    onClose,
    onOpenChange,
    selectedItem,
    isLoading,
    openModal,
    handleConfirm,
  } = useDeleteModal<Category>(deleteCategory, restaurantId);

  return (
    <>
      <Table aria-label="Categories table">
        <TableHeader>
          <TableColumn>Nome</TableColumn>
          <TableColumn className="hidden md:table-cell">
            Descrizione
          </TableColumn>
          <TableColumn align="end">Azioni</TableColumn>
        </TableHeader>
        <TableBody
          emptyContent={<EmptyState description="Nessuna categoria trovata" />}
        >
          {categories.map((category) => (
            <TableRow key={category._id}>
              <TableCell>{category.name}</TableCell>
              <TableCell className="hidden md:table-cell">
                {category.description}
              </TableCell>
              <TableCell>
                <MoreActions>
                  <DropdownItem
                    key="edit"
                    startContent={<Edit2 size={15} />}
                    as={Link}
                    href={`${pathname}/edit/${category._id}?type=${type}`}
                  >
                    Modifica
                  </DropdownItem>
                  <DropdownItem
                    key="delete"
                    className="text-danger"
                    color="danger"
                    startContent={<Trash2 size={15} />}
                    onPress={() => openModal(category)}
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
        title="Elimina categoria"
        itemName={selectedItem?.name ?? "la categoria"}
      />
    </>
  );
}
