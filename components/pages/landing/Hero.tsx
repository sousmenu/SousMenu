import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="flex flex-col gap-4 mt-4 md:mt-8 z-30">
      <div className="flex flex-col items-center gap-2">
        <h1 className="font-bold text-center text-3xl md:text-4xl lg:text-6xl bg-linear-to-br from-primary to-primary-800 bg-clip-text text-transparent">
          Semplifica la gestione dei tuoi menu
        </h1>
        <p className="text-center text-foreground text-sm md:text-lg md:mx-32">
          Gestisci i tuoi menu in modo semplice e intuitivo. Crea e organizza i
          piatti del tuo ristorante con pochi click.
        </p>
      </div>
      <div className="flex flex-col gap-3 items-center">
        <Link
          href="/login"
          className="bg-primary/30 border border-primary rounded-xl px-4 py-2 text-primary font-semibold md:text-lg hover:bg-primary/10 transition-colors"
        >
          Provalo gratis
        </Link>
        <Link
          href="/login"
          className="text-foreground/60 text-center font-semibold text-xs md:text-sm"
        >
          Scopri di più
        </Link>
      </div>
      <div className="relative w-full h-80 md:h-200">
        <Image
          src="/hero_image.png"
          alt="Hero image"
          fill
          className="object-contain"
        />
      </div>
    </div>
  );
}
