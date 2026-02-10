"use client";

import { Category, MenuDetailed } from "@/types/models";
import { Button } from "@heroui/button";
import { ArrowLeft, ChevronLeft } from "lucide-react";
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
        <ArrowLeft onClick={() => router.back()} />
        <p className="font-semibold text-lg">{menu.name}</p>
      </div>
      <div className="flex gap-2 overflow-auto px-4">
        {categories.map((category) => (
          <div
            key={category._id}
            className="px-4 py-1 rounded-full border border-default"
          >
            <p className="text-nowrap text-sm">{category.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
