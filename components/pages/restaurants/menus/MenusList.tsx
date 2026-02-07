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
    <div className="flex flex-col gap-2 pb-4">
      {menus.map((menu) => (
        <Link
          href={`${pathname}/${menu._id}`}
          key={menu._id}
          className="p-4 rounded-2xl bg-content2 border-2 border-default hover:bg-primary/20 hover:border-primary/50 transition-colors cursor-pointer text-center font-semibold border-r-4 border-b-4"
        >
          {menu.name}
        </Link>
      ))}
    </div>
  );
}
