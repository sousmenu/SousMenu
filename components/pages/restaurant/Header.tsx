"use client";

import { Restaurant } from "@/types/models";
import { addToast } from "@heroui/toast";
import { Button } from "@heroui/button";
import { Share } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { MENU_COVERS } from "@/utils/constants";

interface HeaderProps {
  restaurant: Restaurant;
}

export default function Header({ restaurant }: HeaderProps) {
  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: restaurant.name,
        url: window.location.href,
      });
    } else {
      addToast({
        title: "Condivisione non supportata",
        description: "La condivisione non è supportata su questo browser",
        color: "danger",
        radius: "lg",
      });
    }
  };

  return (
    <div
      className="flex justify-between p-4 h-40 lg:rounded-t-2xl"
      style={{
        backgroundImage: `url(${MENU_COVERS.pizzeria})`,
        backgroundSize: "cover",
        backgroundPosition: "bottom",
      }}
    >
      <Link
        href="/"
        className="relative w-10 h-10 bg-content2/40 backdrop-blur-lg rounded-full border border-default/40 flex justify-center items-center hover:bg-content2/30 transition-colors"
      >
        <Image alt="Logo" src="/logo.png" fill />
      </Link>
      <Button
        isIconOnly
        onPress={handleShare}
        className="relative w-10 h-10 bg-content2/40 backdrop-blur-lg rounded-full border border-default/40 flex justify-center items-center"
      >
        <Share size={18} />
      </Button>
    </div>
  );
}
