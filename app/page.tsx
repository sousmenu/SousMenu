"use client"

import { Button } from "@heroui/button";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col mx-32 min-h-screen max-h-screen">
      <div className="flex justify-between py-4 items-center">
        <div className="flex gap-2 items-center">
          <Image src="/logo.png" alt="Logo" width={75} height={75} />
          <p className="text-2xl font-bold">Sous</p>
        </div>
        <Button as={Link} href="/dashboard" color="primary">Area riservata</Button>
      </div>
      <div className="ml-3 flex-1 grid grid-cols-2 w-full items-center justify-between">
        <div className="flex flex-col gap-4">
          <p className="font-bold text-5xl">Semplifica la gestione dei menu</p>
          <p className="text-lg text-gray-600">
            Gestisci i tuoi menu in modo semplice e intuitivo. <br/>Crea e
            organizza i piatti del tuo ristorante con pochi click.
          </p>
          <Button as={Link} href="/dashboard" color="primary" className="w-min">Accedi alla tua area riservata</Button>
        </div>
        <div></div>
      </div>
    </div>
  );
}
