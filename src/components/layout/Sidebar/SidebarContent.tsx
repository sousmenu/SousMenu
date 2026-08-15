"use client";

import { ROUTES } from "@/utils/constants";
import { Avatar, Button } from "@heroui/react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

interface SidebarContentProps {
  username: string;
  email: string;
  onNavigate?: () => void;
}

export default function SidebarContent({
  username,
  email,
  onNavigate,
}: SidebarContentProps) {
  const pathname = usePathname();
  const params = useParams();

  const restaurantId = params?.restaurantId;

  return (
    <div className="flex flex-col justify-between h-full">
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
                    onClick={onNavigate}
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

      <div className="flex flex-col gap-2">
        <Button
          as={Link}
          href="/dashboard/restaurants"
          onPress={onNavigate}
          startContent={<ArrowLeft size={16} />}
          color="default"
          radius="lg"
          variant="light"
          className="mx-3 justify-start text-foreground/80"
        >
          Torna indietro
        </Button>
        <Link
          href="/dashboard/restaurants/account"
          onClick={onNavigate}
          className="flex border-t border-default items-center gap-3 px-4 py-4 hover:bg-content2 transition-colors"
        >
          <Avatar
            name={username}
            className="bg-primary text-white"
            isBordered
          />
          <div className="flex flex-col min-w-0">
            <p className="text-sm font-semibold text-foreground truncate">
              {username}
            </p>
            <p className="text-xs text-foreground/60 truncate">{email}</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
