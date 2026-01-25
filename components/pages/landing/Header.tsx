import { Button } from "@heroui/button";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <div className="flex justify-between py-4 items-center">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 lg:w-12 lg:h-12 relative">
          <Image
            src="/logo.png"
            alt="Logo"
            objectFit="contain"
            fill
            className="w-full h-full"
          />
        </div>
        <p className="text-base lg:text-xl font-bold">SousMenu</p>
      </div>
      <Link
        href="/login"
        className="bg-primary rounded-xl p-2 text-background font-medium text-xs md:text-sm hover:bg-primary/80 transition-colors"
      >
        Area riservata
      </Link>
    </div>
  );
}
