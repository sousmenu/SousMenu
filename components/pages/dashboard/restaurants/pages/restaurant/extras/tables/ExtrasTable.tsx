"use client";

import { Category, Extra } from "@/types/models";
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
import DeleteExtraModal from "../modals/DeleteExtraModal";
import StatusSwitch from "@/components/common/StatusSwitch";
import { updateExtra } from "@/actions/products/extras";
import { createCategoriesMap } from "@/utils/helpers";
import MoreActions from "@/components/common/MoreActions";
import { DropdownItem } from "@heroui/react";

interface ExtrasTableProps {
  extras: Extra[];
  restaurantId: string;
  extraCategories: Category[];
}

export default function ExtrasTable({
  extras,
  restaurantId,
  extraCategories,
}: ExtrasTableProps) {
  const pathname = usePathname();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [selectedExtra, setSelectedExtra] = useState<Extra | null>(null);

  const extraCategoriesMap = createCategoriesMap(extraCategories);

  const handleDeleteClick = (extra: Extra) => {
    setSelectedExtra(extra);
    onOpen();
  };

  return (
    <>
      <Table aria-label="Extras table">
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
        <TableBody emptyContent="Nessun menu trovato">
          {extras.map((extra) => (
            <TableRow key={extra._id}>
              <TableCell>{extra.name}</TableCell>
              <TableCell className="hidden md:table-cell">
                {extraCategoriesMap[extra.category]?.name || "[N.D]"}
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {extra.description}
              </TableCell>
              <TableCell className="hidden md:table-cell text-right">
                {extra.prices.map((price) => price.value).join(" | ")}
              </TableCell>
              <TableCell>
                <StatusSwitch
                  id={extra._id}
                  status={extra.status}
                  onChange={(id, status) =>
                    updateExtra(id, { ...extra, status: status }, restaurantId)
                  }
                />
              </TableCell>
              <TableCell>
                <MoreActions>
                  <DropdownItem
                    key="edit"
                    startContent={<Edit2 size={15} />}
                    as={Link}
                    href={`${pathname}/edit/${extra._id}`}
                  >
                    Modifica
                  </DropdownItem>
                  <DropdownItem
                    key="delete"
                    className="text-danger"
                    color="danger"
                    startContent={<Trash2 size={15} />}
                    onPress={() => handleDeleteClick(extra)}
                  >
                    Elimina
                  </DropdownItem>
                </MoreActions>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <DeleteExtraModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        extra={selectedExtra}
      />
    </>
  );
}
