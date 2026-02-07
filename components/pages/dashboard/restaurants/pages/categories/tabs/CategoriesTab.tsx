"use client";

import Searchbar from "@/components/common/Searchbar";
import { Button } from "@heroui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Category } from "@/types/models";
import { usePathname } from "next/navigation";
import CategoriesTable from "../tables/CategoriesTable";

interface CategoriesTabProps {
  categories: Category[];
  type: "dish" | "drink" | "ingredient";
}

export default function CategoriesTab({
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
    <>
      <div className="flex justify-between gap-2">
        <Searchbar handleSearch={handleSearch} placeholder="Cerca categorie" />
        <Button
          as={Link}
          href={`${pathname}/create?type=${type}`}
          isIconOnly
          color="primary"
          className="font-semibold"
        >
          <Plus />
        </Button>
      </div>
      <CategoriesTable categories={filteredCategories} type={type} />
    </>
  );
}
