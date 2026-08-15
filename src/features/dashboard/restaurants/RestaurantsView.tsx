"use client";

import Searchbar from "@/components/common/Searchbar";
import { useState } from "react";
import { Button } from "@heroui/button";
import { Plus } from "lucide-react";
import { useDisclosure } from "@heroui/react";
import CreateRestaurantModal from "./CreateRestaurantModal";
import RestaurantsGrid from "./RestaurantsGrid";
import { Restaurant } from "@/types/models";

interface RestaurantsViewProps {
  restaurants: Restaurant[];
}

export default function RestaurantsView({ restaurants }: RestaurantsViewProps) {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredRestaurants = restaurants.filter((restaurant) =>
    restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  function handleSearch(query: string) {
    setSearchTerm(query);
  }

  return (
    <>
      <div className="flex justify-between gap-2">
        <Searchbar handleSearch={handleSearch} placeholder="Cerca ristoranti" />
        <Button
          onPress={onOpen}
          startContent={<Plus size={16} />}
          color="primary"
          radius="lg"
        >
          Crea
        </Button>
      </div>
      <RestaurantsGrid restaurants={filteredRestaurants} />
      <CreateRestaurantModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        onClose={onClose}
      />
    </>
  );
}
