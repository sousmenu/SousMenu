"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Menu } from "@/types/models";
import MenuItem from "./MenuItem";

interface SortableMenuItemProps {
  id: string;
  menu: Menu;
  restaurantId: string;
  handleDeleteClick: (menu: Menu) => void;
}

export default function SortableMenuItem({
  id,
  menu,
  restaurantId,
  handleDeleteClick,
}: SortableMenuItemProps) {
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <MenuItem
        menu={menu}
        restaurantId={restaurantId}
        handleDeleteClick={handleDeleteClick}
        dragAttributes={attributes}
        dragListeners={listeners}
      />
    </div>
  );
}
