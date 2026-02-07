"use client";

import Searchbar from "@/components/common/Searchbar";
import { useState } from "react";
import { Button } from "@heroui/button";
import { Plus } from "lucide-react";
import { useDisclosure } from "@heroui/react";
import CreateRestaurantModal from "./modals/CreateRestaurantModal";
import { Restaurant } from "@/types/models";
import RestaurantsGrid from "./RestaurantsGrid";

interface RestaurantsViewProps {
  restaurants: Restaurant[];
}

export default function RestaurantsView({ restaurants }: RestaurantsViewProps) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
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
          isIconOnly
          color="primary"
          className="font-semibold"
        >
          <Plus />
        </Button>
      </div>
      <RestaurantsGrid restaurants={filteredRestaurants} />
      <CreateRestaurantModal isOpen={isOpen} onOpenChange={onOpenChange} />
    </>
  );
}
