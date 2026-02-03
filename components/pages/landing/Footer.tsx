import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 bg-content2 rounded-t-xl border-t border-x border-default md:w-7/8 md:mx-auto">
      <div className="flex flex-col gap-1 p-4">
        <div className="relative w-28 h-7 md:w-30 md:h-7">
          <Image
            src="/logo-with-text.png"
            alt="Logo with text"
            fill
            priority
            className="object-contain"
          />
        </div>
        <p className="text-sm md:text-md">
          Il modo più semplice di gestire il tuo menu
        </p>
      </div>
      <div className="flex flex-col gap-0 p-4 pt-0">
        <p className="text-base font-bold md:text-md">Contatti</p>
        <Link href="mailto:sousmenu@gmail.com" className="text-sm md:text-md">
          sousmenu@gmail.com
        </Link>
      </div>
      <div className="border-t border-default mx-4 py-4">
        <p className="text-center text-xs md:text-sm">
          © {new Date().getFullYear()} SousMenu - Tutti i diritti riservati
        </p>
      </div>
    </footer>
  );
}
