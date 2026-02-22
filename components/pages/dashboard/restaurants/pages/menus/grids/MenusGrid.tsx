"use client";

import { DndContext, closestCenter, DragEndEvent } from "@dnd-kit/core";
import {
  SortableContext,
  rectSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { Menu } from "@/types/models";
import { useDisclosure } from "@heroui/react";
import { useEffect, useId, useMemo, useState } from "react";
import DeleteMenuModal from "../modals/DeleteMenuModal";
import { reorderMenus } from "@/actions/menus/menus";
import { createMenusMap } from "@/utils/helpers";
import SortableMenu from "./SortableMenu";
import { restrictToWindowEdges } from "@dnd-kit/modifiers";

interface MenusGridProps {
  menus: Menu[];
  restaurantId: string;
}

export default function MenusGrid({ menus, restaurantId }: MenusGridProps) {
  const id = useId();

  const menusMap = useMemo(() => createMenusMap(menus), [menus]);
  const [menuOrder, setMenuOrder] = useState<string[]>(menus.map((m) => m._id));

  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [selectedMenu, setSelectedMenu] = useState<Menu | null>(null);

  const handleDeleteClick = (menu: Menu) => {
    setSelectedMenu(menu);
    onOpen();
  };

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    setMenuOrder((items) => {
      const oldIndex = items.indexOf(active.id as string);
      const newIndex = items.indexOf(over.id as string);

      return arrayMove(items, oldIndex, newIndex);
    });
  }

  useEffect(() => {
    const timeout = setTimeout(() => {
      reorderMenus(restaurantId, menuOrder);
    }, 500);

    return () => clearTimeout(timeout);
  }, [menuOrder, restaurantId]);

  return (
    <>
      <DndContext
        id={id}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
        modifiers={[restrictToWindowEdges]}
      >
        <SortableContext items={menuOrder} strategy={rectSortingStrategy}>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {menuOrder.map((menuId) => {
              const menu = menusMap[menuId];
              if (!menu) return null;

              return (
                <SortableMenu
                  key={menuId}
                  id={menuId}
                  menu={menu}
                  restaurantId={restaurantId}
                  handleDeleteClick={handleDeleteClick}
                />
              );
            })}
          </div>
        </SortableContext>
      </DndContext>
      <DeleteMenuModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        menu={selectedMenu}
      />
    </>
  );
}
