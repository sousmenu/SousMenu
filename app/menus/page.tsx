"use client";

import Searchbar from "@/components/common/Searchbar";
import MenusTable from "@/components/pages/menus/MenusTable";
import { Dish, Ingredient, Menu } from "@/utils/types";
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
    id: "d1",
    name: "Margherita",
    ingredients: [
      DUMMY_INGREDIENTS[0],
      DUMMY_INGREDIENTS[1],
      DUMMY_INGREDIENTS[2],
      DUMMY_INGREDIENTS[4],
    ],
    price: 8.5,
    status: "available",
  },
  {
    id: "d2",
    name: "Quattro Formaggi",
    ingredients: [DUMMY_INGREDIENTS[1]],
    price: 10.0,
    status: "unavailable",
  },
  {
    id: "d3",
    name: "Diavola",
    ingredients: [
      DUMMY_INGREDIENTS[0],
      DUMMY_INGREDIENTS[1],
      DUMMY_INGREDIENTS[4],
    ],
    price: 9.5,
    status: "available",
  },
  {
    id: "d4",
    name: "Tiramisu",
    ingredients: [DUMMY_INGREDIENTS[3]],
    price: 5.0,
    status: "available",
  },
];

const DUMMY_MENUS: Menu[] = [
  {
    id: "1",
    name: "Pizze Classiche",
    dishes: [DUMMY_DISHES[0], DUMMY_DISHES[1]],
    status: "available",
  },
  {
    id: "2",
    name: "Pizze Speciali",
    dishes: [DUMMY_DISHES[2]],
    status: "available",
  },
  {
    id: "3",
    name: "Dolci",
    dishes: [DUMMY_DISHES[3]],
    status: "available",
  },
];

export default function Menus() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMenus = DUMMY_MENUS.filter((menu) =>
    menu.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  function handleSearch(query: string) {
    setSearchTerm(query);
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Menu
      </p>
      <div className="flex justify-between gap-2">
        <Searchbar handleSearch={handleSearch} placeholder="Cerca menu" />
        <Button isIconOnly color="primary" className="font-semibold">
          <Plus />
        </Button>
      </div>
      <MenusTable menus={filteredMenus} />
    </div>
  );
}
