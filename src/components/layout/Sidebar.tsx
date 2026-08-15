"use client";

import { ROUTES } from "@/utils/constants";
import { Home } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const params = useParams();

  const restaurantId = params?.restaurantId;

  return (
    <aside className="hidden lg:block min-w-80 max-w-80 bg-background border-r border-default">
      <div className="p-4 pb-2 flex justify-between items-center">
        <Image
          src="/logo_with_text.svg"
          alt="Logo with text"
          width={130}
          height={30}
          priority
          className="object-contain"
        />
        <Link href="/dashboard/restaurants/">
          <Home />
        </Link>
      </div>
      <nav className="p-4 flex flex-col gap-6">
        {ROUTES.map((group) => (
          <div key={group.label} className="flex flex-col gap-2">
            <p className="text-xs font-semibold text-foreground uppercase">
              {group.label}
            </p>
            <>
              {group.items.map((item) => {
                const href = `/dashboard/restaurants/${restaurantId}/${item.path}`;
                const isActive = pathname.startsWith(href);

                return (
                  <Link
                    key={item.path}
                    href={href}
                    className={`
                        flex items-center gap-3 rounded-2xl px-3 py-2 text-sm transition-colors font-semibold
                        ${
                          isActive
                            ? "bg-primary/20 text-primary"
                            : "text-foreground/80 hover:bg-content2"
                        }
                      `}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                );
              })}
            </>
          </div>
        ))}
      </nav>
    </aside>
  );
}
