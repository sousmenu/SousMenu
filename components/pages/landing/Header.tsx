import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <div className="grid grid-cols-3 justify-between py-4 items-center z-30">
      <div className="relative w-28 h-10 md:w-35 md:h-12">
        <Image
          src="/logo-with-text.png"
          alt="Logo with text"
          fill
          priority
          className="object-contain"
        />
      </div>
      <div className="hidden lg:flex justify-center gap-6">
        <Link
          href="#features"
          className="hover:text-primary transition-colors cursor-pointer"
        >
          Funzionalità
        </Link>
        <p>Clienti</p>
        <p>FAQ</p>
      </div>
      <div className="flex justify-end col-span-2 lg:col-span-1">
        <Link
          href="/login"
          className="bg-primary/20 rounded-xl p-2 text-primary font-semibold text-xs md:text-sm hover:bg-primary/10 border border-primary/30 transition-colors w-min"
        >
          Accedi
        </Link>
      </div>
    </div>
  );
}
