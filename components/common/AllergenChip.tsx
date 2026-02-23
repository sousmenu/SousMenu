import type { Allergen } from "@/utils/constants";

interface AllergenChipProps {
  allergen: Allergen;
}

export default function AllergenChip({ allergen }: AllergenChipProps) {
  const IconComponent = allergen.icon;

  return (
    <div
      className="flex items-center justify-center w-6 h-6 rounded-full"
      style={{ backgroundColor: allergen.color }}
    >
      <IconComponent size={14} color="#FFFFFF" />
    </div>
  );
}
