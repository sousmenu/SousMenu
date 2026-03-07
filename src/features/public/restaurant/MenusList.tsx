import { Menu } from "@/types/models";
import Link from "next/link";
import EmptyState from "@/components/common/EmptyState";

interface MenusListProps {
  menus: Menu[];
  restaurantSlug: string;
}

export default function MenusList({ menus, restaurantSlug }: MenusListProps) {
  if (menus.length == 0) {
    return <EmptyState description="Nessun menu disponibile al momento" />;
  }

  return (
    <div className="flex flex-col gap-4 px-4 pb-4">
      {menus.map((menu) => (
        <Link
          key={menu._id}
          href={`/${restaurantSlug}/${menu._id}`}
          className="text-center p-4 rounded-full bg-content2 border border-default hover:bg-primary/10 hover:border-primary/50 cursor-pointer font-semibold"
        >
          {menu.name}
        </Link>
      ))}
    </div>
  );
}
