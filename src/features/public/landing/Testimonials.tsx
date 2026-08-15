"use client";

import { Avatar } from "@heroui/react";

export default function Testimonials() {
  return (
    <section className="relative isolate overflow-hidden bg-transparent px-6 py-24 sm:py-32 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,var(--color-primary),transparent)] opacity-10" />
      <div className="absolute inset-y-0 right-1/2 -z-10 mr-16 w-[200%] origin-bottom-left skew-x-[-30deg] bg-white shadow-xl ring-1 shadow-primary/5 ring-gray-500/10 sm:mr-28 lg:mr-0 xl:mr-16 xl:origin-center" />
      <div className="mx-auto max-w-2xl lg:max-w-4xl">
        <figure className="mt-10">
          <blockquote className="text-center text-xl/8 font-semibold text-gray-900 sm:text-2xl/9">
            <p>
              &ldquo;Da quando usiamo SousMenu non stampiamo più un menu da
              mesi. Cambiamo un prezzo la mattina e la sera è già online, senza
              chiamare nessuno.&rdquo;
            </p>
          </blockquote>
          <figcaption className="mt-10">
            <Avatar
              name="Giulia Bianchi"
              color="primary"
              className="mx-auto"
              isBordered
            />
            <div className="mt-4 flex items-center justify-center space-x-3 text-base">
              <p className="font-semibold text-gray-900 whitespace-nowrap">
                Giulia Bianchi
              </p>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
