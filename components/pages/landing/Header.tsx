import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <div className="flex justify-between py-4 items-center z-30">
      <div className="relative w-28 h-10 md:w-35 md:h-12">
        <Image
          src="/logo-with-text.png"
          alt="Logo with text"
          fill
          priority
          className="object-contain"
        />
      </div>
      <div className="hidden lg:flex gap-6">
        <p>Funzionalità</p>
        <p>Clienti</p>
        <p>FAQ</p>
      </div>
      <Link
        href="/login"
        className="bg-primary/30 rounded-xl p-2 text-primary font-semibold text-xs md:text-sm hover:bg-primary/10 border border-primary/30 transition-colors"
      >
        Area riservata
      </Link>
    </div>
  );
}
