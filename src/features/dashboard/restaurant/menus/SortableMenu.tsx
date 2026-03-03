"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Menu } from "@/types/models";
import MenuItem from "./MenuItem";

interface SortableMenuProps {
  id: string;
  menu: Menu;
  restaurantId: string;
  handleDeleteClick: (menu: Menu) => void;
}

export default function SortableMenu({
  id,
  menu,
  restaurantId,
  handleDeleteClick,
}: SortableMenuProps) {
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
