import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="flex flex-col gap-4 justify-between mt-4 md:mt-8">
      <div className="flex flex-col items-center gap-2">
        <h1 className="font-bold text-center text-3xl md:text-4xl lg:text-6xl bg-linear-to-br from-primary to-primary-800 bg-clip-text text-transparent">
          Semplifica la gestione dei tuoi menu
        </h1>
        <p className="text-center text-sm md:text-lg md:mx-32">
          Gestisci i tuoi menu in modo semplice e intuitivo. Crea e organizza i
          piatti del tuo ristorante con pochi click.
        </p>
      </div>
      <div className="flex flex-col gap-3 items-center justify-center">
        <Link
          href="/login"
          className="bg-primary rounded-xl font-semibold px-6 py-2 text-background text-sm md:text-lg hover:bg-primary/80 transition-colors text-center w-min whitespace-nowrap"
        >
          Area riservata
        </Link>
        <Link
          href="/login"
          className="text-foreground/60 text-center w-min whitespace-nowrap font-semibold text-xs"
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
