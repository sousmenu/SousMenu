import type { Allergen } from "@/utils/constants";

interface AllergenChipProps {
  allergen: Allergen;
}

export default function AllergenChip({ allergen }: AllergenChipProps) {
  const IconComponent = allergen.icon;

  return (
    <div
      className="flex gap-1 items-center justify-center w-min h-min p-1 rounded-full"
      style={{ backgroundColor: allergen.color }}
    >
      <IconComponent size={16} color="#FFFFFF" />
      <p className="text-xs text-background font-medium whitespace-nowrap select-none">
        {allergen.label}
      </p>
    </div>
  );
}
