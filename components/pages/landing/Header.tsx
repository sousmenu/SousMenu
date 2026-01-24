"use client";

import { Button } from "@heroui/button";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <div className="flex justify-between py-4 items-center">
      <div className="flex gap-2 items-center">
        <div className="w-12 h-12 lg:w-18 lg:h-18 relative">
          <Image
            src="/logo.png"
            alt="Logo"
            objectFit="cover"
            fill
            className="w-full h-full"
          />
        </div>
        <p className="text-xl lg:text-2xl font-bold">Sous</p>
      </div>
      <Button variant="shadow" as={Link} href="/login" color="primary">
        Area riservata
      </Button>
    </div>
  );
}
