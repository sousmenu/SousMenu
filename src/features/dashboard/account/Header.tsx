"use client";

import { Home } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <div className="flex p-4 justify-between items-center border-b border-default bg-background">
      <div className="flex justify-start items-center">
        <Image
          src="/logo_with_text.svg"
          alt="Logo with text"
          width={130}
          height={30}
          priority
          className="object-contain"
        />
      </div>
      <Link href="/dashboard/restaurants/">
        <Home className="hover:text-primary transition-colors" />
      </Link>
    </div>
  );
}
