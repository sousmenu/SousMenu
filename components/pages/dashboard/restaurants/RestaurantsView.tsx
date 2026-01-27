"use client";

import Searchbar from "@/components/common/Searchbar";
import React, { useState } from "react";
import RestaurantsList from "./RestaurantsList";

export default function RestaurantsView() {
  const [searchTerm, setSearchTerm] = useState("");

  function handleSearch(query: string) {
    setSearchTerm(query);
  }

  return (
    <>
      <Searchbar handleSearch={handleSearch} placeholder="Cerca ristoranti" />
      <RestaurantsList />
    </>
  );
}
