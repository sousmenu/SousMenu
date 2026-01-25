"use client";

import { ROUTES } from "@/utils/constants";
import { Button } from "@heroui/button";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);

  function toggleIsOpen() {
    setIsOpen((prevState) => !prevState);
  }

  return (
    <div className="lg:hidden relative">
      <div className="p-4 border-b border-default bg-background flex justify-between items-center">
        <div className="flex gap-2 items-center">
          <div className="w-10 h-10 relative">
            <Image
              src="/logo.png"
              alt="Logo"
              objectFit="contain"
              fill
              className="w-full h-full"
            />
          </div>
          <div>
            <p className="font-bold text-foreground">SousMenu</p>
            <p className=" text-xs text-foreground/70">Admin</p>
          </div>
        </div>
        <div onClick={toggleIsOpen}>
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </div>
      </div>
      {isOpen && (
        <div className="p-4 bg-background absolute w-full h-[calc(100vh-73px)] z-50 overflow-y-auto">
          <nav className="flex flex-col gap-6">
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
                      <div key={item.href}>
                        <Link
                          href={item.href}
                          onClick={toggleIsOpen}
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
        </div>
      )}
    </div>
  );
}
