"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function Hero() {
  return (
    <div className="min-h-[calc(100svh-104px)] pt-8 flex flex-col gap-8 justify-between items-center md:min-h-[calc(100svh-112px)] lg:min-h-[calc(125svh)]">
      <motion.div
        className="flex flex-col gap-4"
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          variants={fadeUp}
          className="text-center font-bold text-3xl mx-4 md:text-5xl lg:text-7xl"
        >
          Il tuo{" "}
          <span className="bg-linear-to-br from-primary via-primary to-primary-900 bg-clip-text text-transparent">
            menu
          </span>
          , sempre
          <br /> sotto{" "}
          <span className="bg-linear-to-br from-primary via-primary to-primary-900 bg-clip-text text-transparent">
            controllo.
          </span>
        </motion.h1>
        <motion.p
          variants={fadeUp}
          className="text-sm text-foreground text-center mx-4 md:text-base md:mx-8 lg:text-lg lg:mx-64"
        >
          Crea e gestisci i tuoi menu digitali online, aggiornando piatti,
          prezzi e disponibilità in tempo reale, senza ristampe e senza
          complicazioni.
        </motion.p>
        <motion.div
          variants={fadeUp}
          className="mt-1 flex flex-col gap-2 items-center mx-4"
        >
          <Link
            href="/login"
            className="text-sm font-semibold rounded-xl bg-primary px-4 py-2 w-full text-center text-background hover:bg-primary/80 transition-colors text-nowrap md:w-min md:text-base"
          >
            Prova ora
          </Link>
          <Link
            href="#how_it_works"
            className="text-foreground/80 text-xs md:text-sm hover:text-primary transition-colors"
          >
            Scopri di più
          </Link>
        </motion.div>
      </motion.div>
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="relative w-[calc(100%-16px)] flex-1"
      >
        <Image
          alt="hero_image"
          src="landing/hero_image.svg"
          fill
          className="object-contain object-bottom"
        />
      </motion.div>
    </div>
  );
}
