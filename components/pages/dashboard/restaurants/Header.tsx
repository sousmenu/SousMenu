"use client"

import { Avatar } from "@heroui/avatar";
import Image from "next/image";
import { User } from "better-auth";
import Link from "next/link";

interface HeaderProps {
  user: User;
}

export default function Header({ user }: HeaderProps) {
  return (
    <div className="flex p-4 justify-between border-b border-default bg-background">
      <div className="flex justify-start items-center">
        <Image
          src="/logo_with_text.png"
          alt="Logo with text"
          width={130}
          height={30}
          priority
          className="object-contain"
        />
      </div>
      <Avatar
        as={Link}
        name={user.name}
        isBordered
        size="sm"
        className="bg-primary text-background cursor-pointer"
        href="/dashboard/restaurants/account"
      />
    </div>
  );
}
