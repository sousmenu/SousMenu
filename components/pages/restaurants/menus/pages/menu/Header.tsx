"use client";

import { Category, MenuDetailed } from "@/types/models";
import { Button } from "@heroui/button";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

interface HeaderProps {
  menu: MenuDetailed;
  categories: Category[];
}

export default function Header({ menu, categories }: HeaderProps) {
  const router = useRouter();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2 items-center p-4 pb-0">
        <Button
          isIconOnly
          className="bg-content2 border border-default rounded-xl"
          size="sm"
          onPress={() => router.back()}
        >
          <ChevronLeft />
        </Button>
        <p className="font-semibold text-xl">{menu.name}</p>
      </div>
      <div className="flex overflow-auto pl-4 pb-4">
        {categories.map((category) => (
          <div
            key={category._id}
            className="px-2 py-1 mr-2 rounded-xl bg-content2 border border-default"
          >
            <p className="text-nowrap">{category.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
