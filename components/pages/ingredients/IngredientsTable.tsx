"use client";

import IngredientStatusChip from "@/components/UI/chips/IngredientStatusChip";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
} from "@heroui/table";

export default function IngredientsTable() {
  return (
    <Table aria-label="Ingredients table">
      <TableHeader>
        <TableColumn>Nome</TableColumn>
        <TableColumn>Categoria</TableColumn>
        <TableColumn>Allergeni</TableColumn>
        <TableColumn>Stato</TableColumn>
        <TableColumn>Azioni</TableColumn>
      </TableHeader>
      <TableBody>
        <TableRow key="1">
          <TableCell>Pomodoro</TableCell>
          <TableCell>Verdura</TableCell>
          <TableCell>-</TableCell>
          <TableCell>
            <IngredientStatusChip status="available" />
          </TableCell>
          <TableCell>-</TableCell>
        </TableRow>
        <TableRow key="2">
          <TableCell>Mozzarella</TableCell>
          <TableCell>Formaggi</TableCell>
          <TableCell>Latte</TableCell>
          <TableCell>
            <IngredientStatusChip status="unavailable" />
          </TableCell>
          <TableCell>-</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
