"use client";

import Searchbar from "@/components/common/Searchbar";
import MenusTable from "@/components/pages/menus/MenusTable";
import { Menu } from "@/utils/types";
import { Button } from "@heroui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Menus() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMenus = [].filter((menu: Menu) =>
    menu.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  function handleSearch(query: string) {
    setSearchTerm(query);
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">Menu</p>
      <div className="flex justify-between gap-2">
        <Searchbar handleSearch={handleSearch} placeholder="Cerca menu" />
        <Button
          as={Link}
          href="/dashboard/menus/create"
          isIconOnly
          color="primary"
          className="font-semibold"
        >
          <Plus />
        </Button>
      </div>
      <MenusTable menus={filteredMenus} />
    </div>
  );
}
