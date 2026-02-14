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
import { useDisclosure } from "@heroui/modal";
import { useState } from "react";
import { usePathname } from "next/navigation";
import DeleteCategoryModal from "../modals/DeleteCategoryModal";
import MoreActions from "@/components/common/MoreActions";
import { DropdownItem } from "@heroui/react";

interface CategoriesTableProps {
  categories: Category[];
  type: CategoryType;
}

export default function CategoriesTable({
  categories,
  type,
}: CategoriesTableProps) {
  const pathname = usePathname();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );

  const handleDeleteClick = (category: Category) => {
    setSelectedCategory(category);
    onOpen();
  };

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
        <TableBody emptyContent="Nessuna categoria trovata">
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
                    onPress={() => handleDeleteClick(category)}
                  >
                    Elimina
                  </DropdownItem>
                </MoreActions>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <DeleteCategoryModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        category={selectedCategory}
      />
    </>
  );
}
