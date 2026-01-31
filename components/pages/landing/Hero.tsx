"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";

export default function Hero() {
  // Definiamo i varianti senza la transizione interna, così possiamo controllarla meglio fuori
  const fadeInUp: Variants = {
    initial: {
      opacity: 0,
      y: 20,
    },
    animate: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: custom,
      },
    }),
  };

  return (
    <div className="flex flex-col gap-4 mt-8 z-30">
      <div className="flex flex-col items-center gap-4">
        <motion.h1
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          custom={0}
          className="font-bold text-center text-3xl md:text-5xl xl:text-6xl bg-linear-to-br from-foreground to-foreground/70 bg-clip-text text-transparent"
        >
          Il tuo{" "}
          <span className="bg-linear-to-br from-primary via-primary/80 to-foreground bg-clip-text text-transparent">
            menu
          </span>{" "}
          cambia,
          <br />
          il tuo{" "}
          <span className="bg-linear-to-br from-primary via-primary/80 to-foreground bg-clip-text text-transparent">
            QR code
          </span>{" "}
          no.
        </motion.h1>
        <motion.p
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          custom={0.2}
          className="text-center text-foreground/80 text-sm md:text-lg md:mx-32"
        >
          Crea e gestisci i tuoi menu digitali in modo semplice e intuitivo.
        </motion.p>
      </div>
      <motion.div
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        custom={0.2}
        className="mx-auto"
      >
        <Link
          href="/login"
          className="bg-primary rounded-xl px-4 py-2 text-background font-semibold md:text-lg hover:bg-primary/80 transition-colors w-min text-nowrap block"
        >
          Provalo gratis
        </Link>
      </motion.div>
      <motion.div
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        custom={0.2}
        className="relative w-full aspect-16/10 md:aspect-video max-w-5xl mx-auto mt-8"
      >
        <Image
          src="/hero_image.png"
          alt="Hero image"
          fill
          className="object-contain"
          priority
        />
      </motion.div>
    </div>
  );
}
