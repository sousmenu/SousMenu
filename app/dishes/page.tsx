"use client";

import Searchbar from "@/components/common/Searchbar";
import DishesTable from "@/components/pages/dishes/DishesTable";
import IngredientsTable from "@/components/pages/ingredients/IngredientsTable";
import { Dish, Ingredient } from "@/utils/types";
import { Button } from "@heroui/button";
import { Plus } from "lucide-react";
import { useState } from "react";

const DUMMY_INGREDIENTS: Ingredient[] = [
  {
    id: "1",
    name: "Pomodoro",
    category: "Verdura",
    allergens: "-",
    status: "available",
  },
  {
    id: "2",
    name: "Mozzarella",
    category: "Formaggi",
    allergens: "Latte",
    status: "unavailable",
  },
  {
    id: "3",
    name: "Basilico",
    category: "Erbe",
    allergens: "-",
    status: "available",
  },
  {
    id: "4",
    name: "Farina",
    category: "Cereali",
    allergens: "Glutine",
    status: "available",
  },
  {
    id: "5",
    name: "Olio d'oliva",
    category: "Oli",
    allergens: "-",
    status: "available",
  },
];
const DUMMY_DISHES: Dish[] = [
  {
    id: "1",
    name: "Margherita",
    ingredients: [
      DUMMY_INGREDIENTS[0],
      DUMMY_INGREDIENTS[1],
      DUMMY_INGREDIENTS[2],
    ],
    price: 8.5,
    status: "available",
  },
  {
    id: "2",
    name: "Quattro Formaggi",
    ingredients: [DUMMY_INGREDIENTS[1], DUMMY_INGREDIENTS[3]],
    price: 10.0,
    status: "unavailable",
  },
  {
    id: "3",
    name: "Pane e Olio",
    ingredients: [DUMMY_INGREDIENTS[3], DUMMY_INGREDIENTS[4]],
    price: 5.0,
    status: "available",
  },
];

export default function Dishes() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDishes = DUMMY_DISHES.filter((dish) =>
    dish.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  function handleSearch(query: string) {
    setSearchTerm(query);
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Piatti
      </p>
      <div className="flex justify-between gap-2">
        <Searchbar handleSearch={handleSearch} placeholder="Cerca piatti" />
        <Button isIconOnly color="primary" className="font-semibold">
          <Plus />
        </Button>
      </div>
      <DishesTable dishes={filteredDishes} />
    </div>
  );
}
