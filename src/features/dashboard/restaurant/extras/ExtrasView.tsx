"use client";

import Searchbar from "@/components/common/Searchbar";
import { Button } from "@heroui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Category, Extra } from "@/types/models";
import { usePathname } from "next/navigation";
import ExtrasTable from "./ExtrasTable";

interface ExtrasViewProps {
  extras: Extra[];
  restaurantId: string;
  extraCategories: Category[];
}

export default function ExtrasView({
  extras,
  restaurantId,
  extraCategories,
}: ExtrasViewProps) {
  const pathname = usePathname();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredExtras = extras.filter((extra) =>
    extra.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  function handleSearch(query: string) {
    setSearchTerm(query);
  }

  return (
    <>
      <div className="flex justify-between gap-2">
        <Searchbar
          handleSearch={handleSearch}
          placeholder="Cerca supplementi"
        />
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
      <ExtrasTable
        extras={filteredExtras}
        restaurantId={restaurantId}
        extraCategories={extraCategories}
      />
    </>
  );
}
