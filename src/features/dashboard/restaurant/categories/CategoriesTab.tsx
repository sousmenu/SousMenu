"use client";

import Searchbar from "@/components/common/Searchbar";
import { Button } from "@heroui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Category, CategoryType } from "@/types/models";
import { usePathname } from "next/navigation";
import CategoriesTable from "./CategoriesTable";

interface CategoriesTabProps {
  restaurantId: string;
  categories: Category[];
  type: CategoryType;
}

export default function CategoriesTab({
  restaurantId,
  categories,
  type,
}: CategoriesTabProps) {
  const pathname = usePathname();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  function handleSearch(query: string) {
    setSearchTerm(query);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between gap-2">
        <Searchbar handleSearch={handleSearch} placeholder="Cerca categorie" />
        <Button
          as={Link}
          href={`${pathname}/create?type=${type}`}
          startContent={<Plus size={16} />}
          color="primary"
          radius="lg"
        >
          Crea
        </Button>
      </div>
      <CategoriesTable
        restaurantId={restaurantId}
        categories={filteredCategories}
        type={type}
      />
    </div>
  );
}
