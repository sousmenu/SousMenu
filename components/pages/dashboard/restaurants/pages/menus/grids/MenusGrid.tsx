import { Menu } from "@/types/models";
import { useDisclosure } from "@heroui/react";
import { useState } from "react";
import DeleteMenuModal from "../modals/DeleteMenuModal";
import MenuItem from "./MenuItem";

interface MenusGridProps {
  menus: Menu[];
  restaurantId: string;
}

export default function MenusGrid({ menus, restaurantId }: MenusGridProps) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [selectedMenu, setSelectedMenu] = useState<Menu | null>(null);

  const handleDeleteClick = (menu: Menu) => {
    setSelectedMenu(menu);
    onOpen();
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {menus.map((menu) => (
          <MenuItem
            key={menu._id}
            menu={menu}
            restaurantId={restaurantId}
            handleDeleteClick={handleDeleteClick}
          />
        ))}
      </div>
      <DeleteMenuModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        menu={selectedMenu}
      />
    </>
  );
}
