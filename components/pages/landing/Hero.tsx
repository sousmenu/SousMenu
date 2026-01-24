"use client";

import { Button } from "@heroui/button";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="flex justify-between h-full md:items-center">
      <div className="flex flex-col gap-2 flex-1">
        <h1 className="font-bold text-center text-2xl md:text-4xl md:text-left lg:text-5xl">
          Semplifica la gestione dei menu
        </h1>
        <p className="text-center text-sm md:text-base md:text-left lg:text-lg text-gray-600">
          Gestisci i tuoi menu in modo semplice e intuitivo. Crea e organizza i
          piatti del tuo ristorante con pochi click.
        </p>
        <div className="flex gap-4 justify-center md:justify-start mt-2">
          <Button
            as={Link}
            href="/login"
            color="primary"
            className="md:mx-0 w-min"
            variant="shadow"
          >
            Area riservata
          </Button>
          <Button color="primary" className="md:mx-0 w-min" variant="flat">
            Scopri di più
          </Button>
        </div>
      </div>
      <div className="hidden md:flex flex-1" />
    </div>
  );
}
