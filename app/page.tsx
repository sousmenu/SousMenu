"use client";

import { Button } from "@heroui/button";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col mx-4 md:mx-32 min-h-screen max-h-screen">
      <div className="flex justify-between py-4 items-center">
        <div className="flex gap-2 items-center">
          <div className="w-12 h-12 lg:w-18 lg:h-18 relative">
            <Image
              src="/logo.png"
              alt="Logo"
              objectFit="cover"
              fill
              className="w-full h-full"
            />
          </div>
          <p className="text-lg lg:text-2xl font-bold">Sous</p>
        </div>
        <Button as={Link} href="/dashboard" color="primary">
          Area riservata
        </Button>
      </div>
      <div className="lg:ml-3 flex-1 grid grid-cols-1 lg:grid-cols-2 w-full lg:items-center justify-between">
        <div className="flex flex-col gap-4">
          <p className="font-bold text-center text-3xl lg:text-5xl lg:text-left">
            Semplifica la gestione dei menu
          </p>
          <p className="text-center lg:text-left text-sm lg:text-lg text-gray-600">
            Gestisci i tuoi menu in modo semplice e intuitivo. Crea e organizza
            i piatti del tuo ristorante con pochi click.
          </p>
          <Button
            as={Link}
            href="/dashboard"
            color="primary"
            className="mx-auto lg:mx-0 w-min"
          >
            Accedi alla tua area riservata
          </Button>
        </div>
        <div></div>
      </div>
    </div>
  );
}
