"use client";

import { Tab, Tabs } from "@heroui/tabs";
import { Building2, Wifi } from "lucide-react";
import DetailsTab from "./tabs/DetailsTab";
import WifiTab from "./tabs/WifiTab";
import { Restaurant } from "@/features/restaurants/types";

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
            <Wifi size={16} />
            <span>WiFi</span>
          </div>
        }
        className="flex flex-col gap-4"
      >
        <WifiTab restaurant={restaurant} />
      </Tab>
    </Tabs>
  );
}
