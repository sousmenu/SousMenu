import { updateMenu } from "@/actions/menus/menus";
import StatusSwitch from "@/components/common/StatusSwitch";
import { Menu } from "@/types/models";
import { Button } from "@heroui/button";
import { Edit2, Trash2 } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface MenuItemProps {
  menu: Menu;
  restaurantId: string;
  handleDeleteClick: (menu: Menu) => void;
  dragAttributes?: any;
  dragListeners?: any;
}

export default function MenuItem({
  menu,
  restaurantId,
  handleDeleteClick,
  dragAttributes,
  dragListeners,
}: MenuItemProps) {
  const pathname = usePathname();

  return (
    <div
      key={menu._id}
      className="bg-background rounded-xl border border-default p-4 pl-3 flex justify-between items-center"
    >
      <div className="flex gap-2 items-center">
        <div
          {...dragListeners}
          {...dragAttributes}
          className="cursor-grab text-foreground/70 touch-none"
        >
          ⠿
        </div>
        <div>
          <p className="font-semibold">{menu.name}</p>
          <p className="text-sm text-foreground/70">
            {menu.products.length} prodott
            {menu.products.length == 1 ? "o" : "i"}
          </p>
        </div>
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
  );
}
