"use client";

import DishesStatusChip from "@/components/UI/chips/DishesStatusChip";
import { Dish, Menu } from "@/utils/types";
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

interface MenusTableProps {
  menus: Menu[];
}

export default function MenusTable({ menus }: MenusTableProps) {
  return (
    <Table aria-label="Menus table">
      <TableHeader>
        <TableColumn>Nome</TableColumn>
        <TableColumn className="hidden md:table-cell">Piatti</TableColumn>
        <TableColumn className="hidden md:table-cell">Stato</TableColumn>
        <TableColumn align="end">Azioni</TableColumn>
      </TableHeader>
      <TableBody emptyContent="Nessun menu trovato">
        {menus.map((menu) => (
          <TableRow key={menu.id}>
            <TableCell>{menu.name}</TableCell>
            <TableCell className="hidden md:table-cell">
              {menu.dishes.map((dish) => dish.name).join(", ")}
            </TableCell>
            <TableCell className="hidden md:table-cell">
              <DishesStatusChip status={menu.status} />
            </TableCell>
            <TableCell>
              <div className="flex gap-2 justify-end">
                <Button
                  className="bg-content2 border border-default"
                  size="sm"
                  isIconOnly
                  aria-label="Edit"
                >
                  <Edit2 size={14} />
                </Button>
                <Button size="sm" isIconOnly aria-label="Delete" color="danger">
                  <Trash2 size={14} color="#FFFFFF" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
