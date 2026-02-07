"use client";

import StatusChip from "@/components/UI/chips/StatusChip";
import StatusCircle from "@/components/UI/chips/StatusCircle";
import { Menu, Product } from "@/types/models";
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
import DeleteMenuModal from "../modals/DeleteMenuModal";
import { useDisclosure } from "@heroui/modal";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { createProductsMap } from "@/utils/helpers";

interface MenusTableProps {
  menus: Menu[];
  products: Product[];
}

export default function MenusTable({ menus, products }: MenusTableProps) {
  const pathname = usePathname();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [selectedMenu, setSelectedMenu] = useState<Menu | null>(null);

  const productsMap = createProductsMap(products);

  const handleDeleteClick = (menu: Menu) => {
    setSelectedMenu(menu);
    onOpen();
  };

  return (
    <>
      <Table aria-label="Menus table">
        <TableHeader>
          <TableColumn>Nome</TableColumn>
          <TableColumn className="hidden md:table-cell">Prodotti</TableColumn>
          <TableColumn className="hidden md:table-cell">Stato</TableColumn>
          <TableColumn align="end">Azioni</TableColumn>
        </TableHeader>
        <TableBody emptyContent="Nessun menu trovato">
          {menus.map((menu) => (
            <TableRow key={menu._id}>
              <TableCell>
                <div className="flex items-center gap-2">
                  <StatusCircle status={menu.status} />
                  {menu.name}
                </div>
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {menu.products
                  .map((product) => productsMap[product]?.name || "[N.D]")
                  .join(", ")}
              </TableCell>
              <TableCell className="hidden md:table-cell">
                <StatusChip status={menu.status} />
              </TableCell>
              <TableCell>
                <div className="flex gap-2 justify-end">
                  <Button
                    as={Link}
                    href={`${pathname}/edit/${menu._id}`}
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
                    onPress={() => handleDeleteClick(menu)}
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <DeleteMenuModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        menu={selectedMenu}
      />
    </>
  );
}
