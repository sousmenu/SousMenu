"use client";

import Searchbar from "@/components/common/Searchbar";
import { Button } from "@heroui/button";
import { Plus, QrCode } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Menu } from "@/types/models";
import { usePathname } from "next/navigation";
import MenusGrid from "./MenusGrid";
import EmptyState from "@/components/common/EmptyState";

interface MenusViewProps {
  menus: Menu[];
  restaurantId: string;
  restaurantSlug: string;
}

export default function MenusView({
  menus,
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
            radius="lg"
          >
            <QrCode />
          </Button>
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
      </div>
      {filteredMenus.length > 0 ? (
        <MenusGrid menus={filteredMenus} restaurantId={restaurantId} />
      ) : (
        <EmptyState description="Nessun menu trovato" />
      )}
    </>
  );
}
