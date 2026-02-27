"use client";

import { Restaurant } from "@/types/models";
import { Tab, Tabs } from "@heroui/tabs";
import { Building2, Shirt, Store } from "lucide-react";
import DetailsTab from "./tabs/DetailsTab";
import InfoTab from "./tabs/InfoTab";

interface SettingsViewProps {
  restaurant: Restaurant;
}

export default function SettingsView({ restaurant }: SettingsViewProps) {
  return (
    <Tabs
      aria-label="Settings tabs"
      variant="bordered"
      radius="lg"
      color="primary"
      classNames={{ tabList: "w-full md:w-min", panel: "py-0" }}
    >
      <Tab
        key="details"
        title={
          <div className="flex items-center space-x-2">
            <Building2 size={16} />
            <span>Dettagli</span>
          </div>
        }
        className="flex flex-col gap-4"
      >
        <DetailsTab restaurant={restaurant} />
      </Tab>
      <Tab
        key="info"
        title={
          <div className="flex items-center space-x-2">
            <Store size={16} />
            <span>Informazioni</span>
          </div>
        }
        className="flex flex-col gap-4"
      >
        <InfoTab restaurant={restaurant} />
      </Tab>
      <Tab
        key="appearance"
        title={
          <div className="flex items-center space-x-2">
            <Shirt size={16} />
            <span>Aspetto</span>
          </div>
        }
        className="flex flex-col gap-4 cursor-not-allowed"
        disabled
      ></Tab>
    </Tabs>
  );
}
