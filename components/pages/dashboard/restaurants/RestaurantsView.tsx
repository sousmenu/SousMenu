"use client";

import Searchbar from "@/components/common/Searchbar";
import { useState } from "react";
import RestaurantsList from "./RestaurantsList";
import { Button } from "@heroui/button";
import { Plus } from "lucide-react";
import { useDisclosure } from "@heroui/react";
import CreateRestaurantModal from "./modals/CreateRestaurantModal";

export default function RestaurantsView() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [searchTerm, setSearchTerm] = useState("");

  function handleSearch(query: string) {
    setSearchTerm(query);
  }

  return (
    <>
      <div className="flex justify-between gap-2">
        <Searchbar handleSearch={handleSearch} placeholder="Cerca menu" />
        <Button
          onPress={onOpen}
          isIconOnly
          color="primary"
          className="font-semibold"
        >
          <Plus />
        </Button>
      </div>
      <RestaurantsList />
      <CreateRestaurantModal isOpen={isOpen} onOpenChange={onOpenChange} />
    </>
  );
}
