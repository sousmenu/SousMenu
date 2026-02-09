"use client";

import StatusCircle from "@/components/UI/chips/StatusCircle";
import { Service } from "@/types/models";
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
import DeleteServiceModal from "../modals/DeleteServiceModal";
import StatusSwitch from "@/components/common/StatusSwitch";
import { updateService } from "@/actions/products/services";

interface ServicesTableProps {
  services: Service[];
  restaurantId: string;
}

export default function ServicesTable({
  services,
  restaurantId,
}: ServicesTableProps) {
  const pathname = usePathname();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const handleDeleteClick = (service: Service) => {
    setSelectedService(service);
    onOpen();
  };

  return (
    <>
      <Table aria-label="Services table">
        <TableHeader>
          <TableColumn>Nome</TableColumn>
          <TableColumn className="hidden md:table-cell">
            Descrizione
          </TableColumn>
          <TableColumn className="hidden md:table-cell" align="end">
            Prezzo (€)
          </TableColumn>
          <TableColumn className="hidden md:table-cell">Stato</TableColumn>
          <TableColumn align="end">Azioni</TableColumn>
        </TableHeader>
        <TableBody emptyContent="Nessun menu trovato">
          {services.map((service) => (
            <TableRow key={service._id}>
              <TableCell>
                <div className="flex items-center gap-2">
                  <StatusCircle status={service.status} />
                  {service.name}
                </div>
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {service.description}
              </TableCell>
              <TableCell className="hidden md:table-cell text-right">
                {service.price}
              </TableCell>
              <TableCell className="hidden md:table-cell">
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
                <div className="flex gap-2 justify-end">
                  <Button
                    as={Link}
                    href={`${pathname}/edit/${service._id}`}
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
                    onPress={() => handleDeleteClick(service)}
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <DeleteServiceModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        service={selectedService}
      />
    </>
  );
}
