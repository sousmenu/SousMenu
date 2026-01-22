"use client";

import { BookOpen, Home, Leaf, Utensils } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const routes = [
  {
    label: "Generale",
    items: [{ label: "Home", href: "/", icon: Home }],
  },
  {
    label: "Gestione",
    items: [
      { label: "Menu", href: "/menus", icon: BookOpen },
      { label: "Piatti", href: "/dishes", icon: Utensils },
      { label: "Ingredienti", href: "/ingredients", icon: Leaf },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="min-w-80 max-w-80 bg-background border-r border-default">
      <div className="mx-4 py-4 border-b border-default flex items-center gap-2">
        <Image
          src="/logo.png"
          alt="Logo"
          width={50}
          height={50}
          className="rounded-xl border border-default"
        />
        <div>
          <p className="font-semibold text-lg text-foreground">Tablely</p>
          <p className=" text-sm text-foreground/70">Admin</p>
        </div>
      </div>
      <nav className="p-4 flex flex-col gap-6">
        {routes.map((group) => (
          <div key={group.label} className="flex flex-col gap-2">
            <p className="text-xs font-semibold text-foreground uppercase">
              {group.label}
            </p>
            <div className="flex flex-col gap-2">
              {group.items.map((item) => {
                const isActive = pathname === item.href;

                return (
                  <div key={item.href}>
                    <Link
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
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
