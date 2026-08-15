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
          radius="lg"
        >
          <EllipsisVertical size={18} className="text-default-600" />
        </Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Actions">{children}</DropdownMenu>
    </Dropdown>
  );
}
