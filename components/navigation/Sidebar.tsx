"use client";

import { ROUTES } from "@/utils/constants";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:block min-w-80 max-w-80 bg-background border-r border-default">
      <div className="mx-4 py-4 border-b border-default flex items-center gap-2">
        <div className="w-12 h-12 relative">
          <Image
            src="/logo.png"
            alt="Logo"
            objectFit="contain"
            fill
            className="w-full h-full"
          />
        </div>
        <div>
          <p className="font-bold text-lg text-foreground">SousMenu</p>
          <p className="text-sm text-foreground">Admin</p>
        </div>
      </div>
      <nav className="p-4 flex flex-col gap-6">
        {ROUTES.map((group) => (
          <div key={group.label} className="flex flex-col gap-2">
            <p className="text-xs font-semibold text-foreground uppercase">
              {group.label}
            </p>
            <div className="flex flex-col gap-2">
              {group.items.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/dashboard" &&
                    pathname.startsWith(item.href + "/"));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`
                        flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors font-semibold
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
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
