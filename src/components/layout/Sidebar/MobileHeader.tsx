"use client";

import {
  Drawer,
  DrawerContent,
  DrawerBody,
  DrawerHeader,
  useDisclosure,
  Avatar,
} from "@heroui/react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import SidebarContent from "./SidebarContent";

interface MobileHeaderProps {
  username: string;
  email: string;
}

export default function MobileHeader({ username, email }: MobileHeaderProps) {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();

  return (
    <div className="lg:hidden">
      <div className="p-4 border-b border-default bg-background flex justify-between items-center">
        <button onClick={onOpen} aria-label="Apri menu">
          <Menu size={22} />
        </button>
        <Avatar
          as={Link}
          href="/dashboard/restaurants/account"
          name={username}
          className="bg-primary text-white"
          isBordered
          size="sm"
        />
      </div>

      <Drawer
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        placement="left"
        size="full"
        hideCloseButton
        classNames={{
          base: "w-[90%] max-w-sm",
        }}
      >
        <DrawerContent>
          <DrawerHeader className="flex justify-between items-center border-b border-default">
            <Image
              src="/logo_with_text.svg"
              alt="Logo with text"
              width={110}
              height={26}
              className="object-contain"
            />
          </DrawerHeader>
          <DrawerBody className="p-0">
            <SidebarContent
              username={username}
              email={email}
              onNavigate={onClose}
            />
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
