import { ALLERGENS } from "@/utils/constants";
import { Category } from "@/utils/types";
import { Card, CardBody } from "@heroui/react";

type Props = {
  value?: Category;
  onChange: (category: Category) => void;
};

export function AllergensSelector({ value, onChange }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm">Allergeni</p>
      <div className="flex gap-2 flex-wrap">
        {ALLERGENS.map((category) => {
          const isActive = value === category;

          return (
            <div
              key={category.code}
              className="rounded-xl border border-default bg-content2 cursor-pointer"
            >
              <p className="p-2 text-sm">{category.label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
