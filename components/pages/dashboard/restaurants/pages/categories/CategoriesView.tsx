"use client";

import { Category } from "@/utils/types";
import { Tab, Tabs } from "@heroui/tabs";
import { Apple, Beer, Utensils } from "lucide-react";
import CategoriesTab from "./tabs/CategoriesTab";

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
  return (
    <Tabs
      aria-label="Categories tabs"
      variant="bordered"
      radius="lg"
      color="primary"
      classNames={{ tabList: "w-full md:w-min", panel: "py-0" }}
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
