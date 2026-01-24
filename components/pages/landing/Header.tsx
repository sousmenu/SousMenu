import { Button } from "@heroui/button";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <div className="flex justify-between py-4 items-center">
      <div className="flex items-center">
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
      <Link
        href="/login"
        className="bg-primary rounded-xl p-2 text-background font-medium text-xs md:text-base hover:bg-primary/80 transition-colors"
      >
        Area riservata
      </Link>
    </div>
  );
}
