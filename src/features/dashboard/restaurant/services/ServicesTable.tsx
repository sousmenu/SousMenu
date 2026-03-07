"use client";

import { Category, Service } from "@/types/models";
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
import StatusSwitch from "@/components/forms/StatusSwitch";
import { deleteService, updateService } from "@/actions/services";
import { createCategoriesMap } from "@/utils/helpers";
import MoreActions from "@/components/common/MoreActions";
import { DropdownItem } from "@heroui/react";
import EmptyState from "@/components/common/EmptyState";
import { useDeleteModal } from "@/hooks/useDeleteModal";
import DeleteModal from "@/components/modals/DeleteModal";

interface ServicesTableProps {
  services: Service[];
  restaurantId: string;
  serviceCategories: Category[];
}

export default function ServicesTable({
  services,
  restaurantId,
  serviceCategories,
}: ServicesTableProps) {
  const pathname = usePathname();
  const {
    isOpen,
    onClose,
    onOpenChange,
    selectedItem,
    isLoading,
    openModal,
    handleConfirm,
  } = useDeleteModal<Service>(deleteService, restaurantId);

  const serviceCategoriesMap = useMemo(
    () => createCategoriesMap(serviceCategories),
    [serviceCategories],
  );

  return (
    <>
      <Table aria-label="Services table">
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
          emptyContent={<EmptyState description="Nessun servizio trovato" />}
        >
          {services.map((service) => (
            <TableRow key={service._id}>
              <TableCell>{service.name}</TableCell>
              <TableCell className="hidden md:table-cell">
                {serviceCategoriesMap[service.category]?.name || "[N.D]"}
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {service.description}
              </TableCell>
              <TableCell className="hidden md:table-cell text-right">
                {service.prices.map((price) => price.value).join(" | ")}
              </TableCell>
              <TableCell>
                <StatusSwitch
                  id={service._id}
                  status={service.status}
                  onChange={(id, status) =>
                    updateService(
                      id,
                      { ...service, status: status },
                      restaurantId,
                    )
                  }
                />
              </TableCell>
              <TableCell>
                <MoreActions>
                  <DropdownItem
                    key="edit"
                    startContent={<Edit2 size={15} />}
                    as={Link}
                    href={`${pathname}/edit/${service._id}`}
                  >
                    Modifica
                  </DropdownItem>
                  <DropdownItem
                    key="delete"
                    className="text-danger"
                    color="danger"
                    startContent={<Trash2 size={15} />}
                    onPress={() => openModal(service)}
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
        title="Elimina servizio"
        itemName={selectedItem?.name ?? "il servizio"}
      />
    </>
  );
}
