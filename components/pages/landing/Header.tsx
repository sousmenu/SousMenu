import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <div className="sticky top-0 z-50 backdrop-blur-md bg-background/80 flex justify-between items-center p-4 md:w-7/8 mx-auto transition-all duration-300">
      <div className="relative w-30 h-10 md:w-35 md:h-12">
        <Image
          src="/logo-with-text.png"
          alt="Logo with text"
          fill
          priority
          className="object-contain"
        />
      </div>
      <div className="hidden lg:flex justify-center gap-4">
        <Link
          href="#how_it_works"
          className="text-foreground/80 font-medium hover:text-primary transition-colors"
        >
          Come funziona
        </Link>
        <Link
          href="#features"
          className="text-foreground/80 font-medium hover:text-primary transition-colors"
        >
          Cosa puoi fare
        </Link>
        <Link
          href="#faqs"
          className="text-foreground/80 font-medium hover:text-primary transition-colors"
        >
          Domande frequenti
        </Link>
      </div>
      <div className="flex justify-end">
        <Link
          href="/login"
          className="text-sm bg-primary/20 p-2 px-4 text-primary-600 rounded-xl w-min text-nowrap hover:bg-primary/10 transition-colors"
        >
          Accedi
        </Link>
      </div>
    </div>
  );
}
