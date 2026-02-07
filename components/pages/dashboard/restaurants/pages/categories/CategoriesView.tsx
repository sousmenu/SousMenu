"use client";

import { Category } from "@/types/models";
import { Tab, Tabs } from "@heroui/tabs";
import { Apple, Beer, Utensils } from "lucide-react";
import CategoriesTab from "./tabs/CategoriesTab";
import { Key, useState } from "react";

interface CategoriesViewProps {
  dishCategories: Category[];
  drinkCategories: Category[];
  ingredientCategories: Category[];
}

export default function CategoriesView({
  dishCategories,
  drinkCategories,
  ingredientCategories,
}: CategoriesViewProps) {
  const [activeTab, setActiveTab] = useState(() => {
    if (typeof window === "undefined") return "dishes";
    
    return localStorage.getItem("categoriesTab") || "dishes";
  });

  function handleSelectionChange(key: Key) {
    const tabKey = String(key);

    setActiveTab(tabKey);
    localStorage.setItem("categoriesTab", tabKey);
  }

  return (
    <Tabs
      aria-label="Categories tabs"
      variant="bordered"
      radius="lg"
      color="primary"
      classNames={{ tabList: "w-full md:w-min", panel: "py-0" }}
      selectedKey={activeTab}
      onSelectionChange={handleSelectionChange}
    >
      <Tab
        key="dishes"
        title={
          <div className="flex items-center space-x-2">
            <Utensils size={16} />
            <span>Piatti</span>
          </div>
        }
        className="flex flex-col gap-4"
      >
        <CategoriesTab categories={dishCategories} type="dish" />
      </Tab>
      <Tab
        key="drinks"
        title={
          <div className="flex items-center space-x-2">
            <Beer size={16} />
            <span>Bevande</span>
          </div>
        }
        className="flex flex-col gap-4"
      >
        <CategoriesTab categories={drinkCategories} type="drink" />
      </Tab>
      <Tab
        key="ingredients"
        title={
          <div className="flex items-center space-x-2">
            <Apple size={16} />
            <span>Ingredienti</span>
          </div>
        }
        className="flex flex-col gap-4"
      >
        <CategoriesTab categories={ingredientCategories} type="ingredient" />
      </Tab>
    </Tabs>
  );
}
