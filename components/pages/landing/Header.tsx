import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <div className="flex justify-between py-4 items-center z-30">
      <div className="flex justify-start items-center">
        <Image
          src="/logo-with-text.png"
          alt="Logo with text"
          width={130}
          height={30}
          priority
          className="object-contain"
        />
      </div>
      <Link
        href="/login"
        className="bg-primary rounded-xl p-2 text-background font-semibold text-xs md:text-sm hover:bg-primary/80 transition-colors"
      >
        Area riservata
      </Link>
    </div>
  );
}
