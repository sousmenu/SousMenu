import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <div className="flex justify-between py-4 items-center z-30">
      <div className="flex items-center gap-2">
        <div className="relative w-10 h-10 lg:w-12 lg:h-12">
          <Image
            src="/logo.png"
            alt="Logo"
            objectFit="contain"
            fill
            className="w-full h-full"
          />
        </div>
        <p className=" font-bold lg:text-lg">SousMenu</p>
      </div>
      <Link
        href="/login"
        className="bg-primary/30 border border-primary rounded-xl p-2 text-primary font-semibold text-xs md:text-sm hover:bg-primary/10 transition-colors"
      >
        Area riservata
      </Link>
    </div>
  );
}
