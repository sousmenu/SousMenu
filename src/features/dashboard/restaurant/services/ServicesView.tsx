"use client";

import Searchbar from "@/components/common/Searchbar";
import { Button } from "@heroui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Category, Service } from "@/types/models";
import { usePathname } from "next/navigation";
import ServicesTable from "./ServicesTable";

interface ServicesViewProps {
  services: Service[];
  restaurantId: string;
  serviceCategories: Category[];
}

export default function ServicesView({
  services,
  restaurantId,
  serviceCategories,
}: ServicesViewProps) {
  const pathname = usePathname();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  function handleSearch(query: string) {
    setSearchTerm(query);
  }

  return (
    <>
      <div className="flex justify-between gap-2">
        <Searchbar handleSearch={handleSearch} placeholder="Cerca servizi" />
        <Button
          as={Link}
          href={`${pathname}/create`}
          startContent={<Plus size={16} />}
          color="primary"
          radius="lg"
        >
          Crea
        </Button>
      </div>
      <ServicesTable
        services={filteredServices}
        restaurantId={restaurantId}
        serviceCategories={serviceCategories}
      />
    </>
  );
}
