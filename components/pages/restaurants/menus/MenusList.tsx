"use client";

import { Menu } from "@/types/models";
import { usePathname } from "next/navigation";
import Link from "next/link";

interface MenusListProps {
  menus: Menu[];
}

export default function MenusList({ menus }: MenusListProps) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col gap-4 px-4 pb-4">
      {menus.map((menu) => (
        <Link
          href={`${pathname}/${menu._id}`}
          key={menu._id}
          className="p-4 rounded-full bg-content2 border border-default hover:bg-primary/20 hover:border-primary/50 transition-colors cursor-pointer text-center font-semibold"
        >
          {menu.name}
        </Link>
      ))}
    </div>
  );
}
