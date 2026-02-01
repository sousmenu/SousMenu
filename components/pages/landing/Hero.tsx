import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="flex bg-blue-500 flex-col md:flex-row min-h-[calc(100vh-80px)] md:h-[calc(100vh-80px)] w-full items-center justify-center gap-8 md:w-7/8 md:mx-auto">
      <div className="mx-4 mt-8 md:mx-0 md:mt-0 md:w-6/10 flex flex-col gap-4 justify-center md:h-full">
        <h1 className="text-3xl md:text-6xl font-bold text-center md:text-left">
          Il tuo{" "}
          <span className="bg-linear-to-br from-primary via-primary to-primary-900 bg-clip-text text-transparent">
            menu
          </span>
          , sempre sotto{" "}
          <span className="bg-linear-to-br from-primary via-primary to-primary-900 bg-clip-text text-transparent">
            controllo.
          </span>
        </h1>
        <p className="text-sm text-center md:text-left md:text-lg">
          Crea e gestisci i tuoi menu digitali online, aggiornando piatti,
          prezzi e disponibilità in tempo reale, senza ristampe e senza
          complicazioni.
        </p>
        <div className="mt-1 flex flex-col md:flex-row gap-4 items-center">
          <Link
            href="/login"
            className="text-sm md:text-base rounded-xl bg-primary px-4 py-2 w-full text-center md:w-min text-nowrap text-background hover:bg-primary/80 transition-colors"
          >
            Prova ora
          </Link>
          <Link
            href="#features"
            className="text-foreground/80 text-xs md:text-sm hover:text-primary transition-colors"
          >
            Scopri di più
          </Link>
        </div>
      </div>
      <div className="relative flex h-[100dvh] md:h-[90%] w-9/10 md:w-3/10">
        <Image
          src="/hero_image.svg"
          fill
          className="object-contain object-center md:object-right"
          alt="hero_image"
          priority
        />
      </div>
    </div>
  );
}
