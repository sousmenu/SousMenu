import Link from "next/link";

export default function Hero() {
  return (
    <div className="flex justify-between h-full mt-4 md:mt-0 md:items-center">
      <div className="flex flex-col gap-2 flex-1">
        <h1 className="font-bold text-center text-2xl md:text-4xl md:text-left lg:text-5xl">
          Semplifica la gestione dei menu
        </h1>
        <p className="text-center text-sm md:text-base md:text-left lg:text-lg">
          Gestisci i tuoi menu in modo semplice e intuitivo. Crea e organizza i
          piatti del tuo ristorante con pochi click.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start mt-2">
          <Link
            href="/login"
            className="bg-primary rounded-xl p-2 text-background font-medium text-sm md:text-base hover:bg-primary/80 transition-colors text-center"
          >
            Area riservata
          </Link>
          <Link
            href="/login"
            className="bg-primary/30 rounded-xl p-2 text-primary  text-sm md:text-base hover:bg-primary/10 transition-colors text-center"
          >
            Scopri di più
          </Link>
        </div>
      </div>
      <div className="hidden md:flex flex-1" />
    </div>
  );
}
