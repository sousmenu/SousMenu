"use client";

import Searchbar from "@/components/common/Searchbar";
import { Button } from "@heroui/button";
import { Plus, QrCode } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Menu, Product } from "@/types/models";
import MenusTable from "./tables/MenusTable";
import { usePathname } from "next/navigation";

interface MenusViewProps {
  menus: Menu[];
  products: Product[];
  restaurantId: string;
  restaurantSlug: string;
}

export default function MenusView({
  menus,
  products,
  restaurantId,
  restaurantSlug,
}: MenusViewProps) {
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
        <div className="flex gap-2">
          <Button
            as={Link}
            href={`/${restaurantSlug}`}
            color="primary"
            variant="bordered"
            isIconOnly
          >
            <QrCode />
          </Button>
          <Button
            as={Link}
            href={`${pathname}/create`}
            isIconOnly
            color="primary"
          >
            <Plus />
          </Button>
        </div>
      </div>
      <MenusTable
        menus={filteredMenus}
        products={products}
        restaurantId={restaurantId}
      />
    </>
  );
}
