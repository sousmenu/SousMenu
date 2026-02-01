import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-8 p-4 bg-pink-500 bg-content2 border-t border-x rounded-t-xl border-default grid grid-cols-1 md:grid-cols-2 gap-4 md:w-7/8 mx-auto">
      <div className="flex flex-col items-start gap-2">
        <div className="relative w-28 h-7 md:w-30 md:h-7">
          <Image
            src="/logo-with-text.png"
            alt="logo_with_text"
            fill
            priority
            className="object-contain"
          />
        </div>
        <p className="text-sm md:text-md">Il gestionale di menu digitali</p>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-base md:text-md font-semibold">Contatti</p>
        <Link href="mailto:sousmenu@gmail.com" className="text-sm md:text-md">
          sousmenu@gmail.com
        </Link>
      </div>
    </footer>
  );
}
