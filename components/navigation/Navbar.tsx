"use client";

import { ROUTES } from "@/utils/constants";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const params = useParams();

  const restaurantId = params?.restaurantId;

  const [isOpen, setIsOpen] = useState(false);

  function toggleIsOpen() {
    setIsOpen((prevState) => !prevState);
  }

  return (
    <div className="lg:hidden relative">
      <div className="p-4 border-b border-default bg-background flex justify-between items-center">
        <div className="flex justify-start items-center">
          <Image
            src="/logo-with-text.png"
            alt="Logo with text"
            width={120}
            height={30}
            priority
            className="object-contain"
          />
        </div>
        <div className="cursor-pointer" onClick={toggleIsOpen}>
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
                <>
                  {group.items.map((item) => {
                    const href = `/dashboard/restaurants/${restaurantId}/${item.path}`;
                    const isActive = pathname.startsWith(href);

                    return (
                      <div key={item.path}>
                        <Link
                          href={href}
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
                </>
              </div>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
