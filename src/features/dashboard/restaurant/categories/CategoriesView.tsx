"use client";

import { Category } from "@/types/models";
import { Beer, HandPlatter, ListPlus, Utensils } from "lucide-react";
import { Key, useState } from "react";
import CategoriesTab from "./CategoriesTab";
import { Tabs, Tab } from "@heroui/react";

interface CategoriesViewProps {
  restaurantId: string;
  dishCategories: Category[];
  drinkCategories: Category[];
  extraCategories: Category[];
  serviceCategories: Category[];
}

export default function CategoriesView({
  restaurantId,
  dishCategories,
  drinkCategories,
  extraCategories,
  serviceCategories,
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

  const tabs = [
    {
      key: "dishes",
      label: "Piatti",
      icon: <Utensils size={16} />,
      data: dishCategories,
      type: "dish",
    },
    {
      key: "drinks",
      label: "Bevande",
      icon: <Beer size={16} />,
      data: drinkCategories,
      type: "drink",
    },
    {
      key: "extra",
      label: "Supplementi",
      icon: <ListPlus size={16} />,
      data: extraCategories,
      type: "extra",
    },
    {
      key: "service",
      label: "Servizi",
      icon: <HandPlatter size={16} />,
      data: serviceCategories,
      type: "service",
    },
  ];

  return (
    <Tabs
      aria-label="Categories tabs"
      variant="bordered"
      radius="lg"
      color="primary"
      classNames={{ tabList: "w-full md:w-min", panel: "py-0" }}
      selectedKey={activeTab}
      onSelectionChange={handleSelectionChange}
      items={tabs}
    >
      {(item) => (
        <Tab
          key={item.key}
          title={
            <div className="flex items-center space-x-2">
              {item.icon}
              <span>{item.label}</span>
            </div>
          }
        >
          <CategoriesTab
            restaurantId={restaurantId}
            categories={item.data}
            type={item.type as any}
          />
        </Tab>
      )}
    </Tabs>
  );
}
