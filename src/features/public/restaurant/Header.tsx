"use client";

import { addToast } from "@heroui/toast";
import { Button } from "@heroui/button";
import { Share } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Restaurant } from "@/types/models";
import { useState } from "react";

interface HeaderProps {
  restaurant: Restaurant;
}

export default function Header({ restaurant }: HeaderProps) {
  async function handleShare() {
    if (!navigator.share) {
      addToast({
        title: "Condivisione non supportata",
        description: "Il tuo browser non supporta la condivisione nativa",
        color: "warning",
      });
      return;
    }

    try {
      await navigator.share({
        title: restaurant.name,
        text: `Dai un'occhiata al menu di ${restaurant.name}`,
        url: window.location.href,
      });
    } catch (error) {
      // Ignore the error if the user aborted the action
      if ((error as Error).name !== "AbortError") {
        console.error("Errore durante la condivisione:", error);
      }
    }
  }

  return (
    <div className="flex justify-between p-4 lg:rounded-t-2xl relative">
      <RestaurantCover restaurantId={restaurant._id} />
      <Link
        href="/"
        aria-label="Torna alla home"
        className="relative w-10 h-10 bg-background rounded-full border border-default flex justify-center items-center overflow-hidden hover:bg-background/80 transition-colors"
      >
        <Image
          alt="Logo"
          src="/logo.svg"
          fill
          className="object-contain p-1.5"
        />
      </Link>
      <Button
        isIconOnly
        aria-label="Condividi ristorante"
        onPress={handleShare}
        className="relative w-10 h-10 bg-background rounded-full border border-default flex justify-center items-center transition-colors"
      >
        <Share size={18} />
      </Button>
    </div>
  );
}

function RestaurantCover({ restaurantId }: { restaurantId: string }) {
  const [error, setError] = useState(false);
  const src = `${process.env.NEXT_PUBLIC_CDN_URL}/restaurants/${restaurantId}/cover.jpg`;

  return (
    <div className="absolute top-0 left-0 w-full h-32 overflow-hidden lg:rounded-t-2xl bg-content2 border-b border-default">
      {!error && (
        <Image
          src={src}
          alt="Cover ristorante"
          fill
          priority
          className="object-cover transition-opacity duration-500"
          sizes="(max-width: 1024px) 100vw, 1024px"
          onError={() => setError(true)}
        />
      )}
    </div>
  );
}
