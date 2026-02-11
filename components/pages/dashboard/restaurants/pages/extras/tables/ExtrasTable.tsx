"use client";

import { Category, Extra } from "@/types/models";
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
import DeleteExtraModal from "../modals/DeleteExtraModal";
import StatusSwitch from "@/components/common/StatusSwitch";
import { updateExtra } from "@/actions/products/extras";
import { createCategoriesMap } from "@/utils/helpers";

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
                <div className="flex gap-2 justify-end">
                  <Button
                    as={Link}
                    href={`${pathname}/edit/${extra._id}`}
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
                    onPress={() => handleDeleteClick(extra)}
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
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
