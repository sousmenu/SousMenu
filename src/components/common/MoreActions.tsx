import { Dropdown, DropdownMenu, DropdownTrigger } from "@heroui/dropdown";
import { Button } from "@heroui/button";
import { EllipsisVertical } from "lucide-react";
import { CollectionChildren } from "@react-types/shared";

interface MoreActionsProps {
  children: CollectionChildren<object>;
}

export default function MoreActions({ children }: MoreActionsProps) {
  return (
    <Dropdown placement="bottom-end">
      <DropdownTrigger>
        <Button
          size="sm"
          className="bg-content2 border border-default"
          isIconOnly
        >
          <EllipsisVertical size={18} className="stroke-foreground/80" />
        </Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Dish actions">{children}</DropdownMenu>
    </Dropdown>
  );
}
