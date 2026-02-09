import { updateMenu } from "@/actions/menus/menus";
import StatusSwitch from "@/components/common/StatusSwitch";
import { Menu } from "@/types/models";
import { Button } from "@heroui/button";
import { useDisclosure } from "@heroui/react";
import { Edit2, Trash2 } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import DeleteMenuModal from "../modals/DeleteMenuModal";

interface MenusGridProps {
  menus: Menu[];
  restaurantId: string;
}

export default function MenusGrid({
  menus,
  restaurantId,
}: MenusGridProps) {
  const pathname = usePathname();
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
          <div
            key={menu._id}
            className="bg-background rounded-xl border border-default p-4 flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">{menu.name}</p>
              <p className="text-sm text-foreground/70">
                {menu.products.length} prodott
                {menu.products.length == 1 ? "o" : "i"}
              </p>
            </div>
            <div className="flex gap-2 justify-end">
              <StatusSwitch
                id={menu._id}
                status={menu.status}
                onChange={(id, status) =>
                  updateMenu(id, { ...menu, status: status }, restaurantId)
                }
              />
              <Button
                as={Link}
                href={`${pathname}/edit/${menu._id}`}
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
                onPress={() => handleDeleteClick(menu)}
              >
                <Trash2 size={14} />
              </Button>
            </div>
          </div>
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
