"use client";

import { RestaurantAvatar } from "@/components/common/RestaurantAvatar";
import { ChevronRight, Info } from "lucide-react";
import { useDisclosure } from "@heroui/react";
import InfoModal from "./InfoModal";
import { Restaurant } from "@/types/models";

interface RestaurantInfoProps {
  restaurant: Restaurant;
}

export default function RestaurantInfo({ restaurant }: RestaurantInfoProps) {
  return (
    <div className="flex flex-col gap-4 px-4">
      <div className="flex flex-col gap-1">
        <RestaurantAvatar
          restaurantId={restaurant._id}
          name={restaurant.name}
          size={72}
        />
        <p className="font-semibold text-2xl">{restaurant.name}</p>
        {restaurant.description && (
          <p className="text-sm text-default-600 whitespace-pre-wrap">
            {restaurant.description}
          </p>
        )}
      </div>
      <OtherInfo restaurant={restaurant} />
    </div>
  );
}

function OtherInfo({ restaurant }: RestaurantInfoProps) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const availableInfo = [
    restaurant.address ? "Indirizzo" : null,
    restaurant.phoneNumber?.number ? "Telefono" : null,
    restaurant.wifi?.name ? "WiFi" : null,
  ].filter(Boolean);

  if (availableInfo.length == 0) return null;

  return (
    <>
      <div
        onClick={onOpen}
        className="flex justify-between items-center mb-2 cursor-pointer"
      >
        <div className="flex gap-2 items-center">
          <Info size={18} className="text-default-600" />
          <div className="flex flex-col">
            <p className="text-sm font-medium">Info</p>
            <p className="text-xs text-default-600">
              {availableInfo.join(" · ")}
            </p>
          </div>
        </div>
        <ChevronRight size={18} className="text-default-600" />
      </div>
      <InfoModal
        restaurant={restaurant}
        isOpen={isOpen}
        onOpenChange={onOpenChange}
      />
    </>
  );
}
