"use client";

import Searchbar from "@/components/common/Searchbar";
import { Button } from "@heroui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Dish, Menu } from "@/utils/types";
import MenusTable from "./tables/MenusTable";
import { usePathname } from "next/navigation";

interface MenusViewProps {
  menus: Menu[];
  dishesMap: Map<string, Dish>;
}

export default function MenusView({ menus, dishesMap }: MenusViewProps) {
  const pathname = usePathname();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMenus = menus.filter((menu) =>
    menu.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  function handleSearch(query: string) {
    setSearchTerm(query);
  }

  return (
    <>
      <div className="flex justify-between gap-2">
        <Searchbar handleSearch={handleSearch} placeholder="Cerca menu" />
        <Button
          as={Link}
          href={`${pathname}/create`}
          isIconOnly
          color="primary"
          className="font-semibold"
        >
          <Plus />
        </Button>
      </div>
      <MenusTable menus={filteredMenus} dishesMap={dishesMap} />
    </>
  );
}
