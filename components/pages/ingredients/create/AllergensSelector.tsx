import { ALLERGENS } from "@/utils/constants";
import { Allergen } from "@/utils/types";

type AllergensSelectorProps = {
  value?: string[];
  onChange: (allergens: string[]) => void;
};

export function AllergensSelector({
  value = [],
  onChange,
}: AllergensSelectorProps) {
  const handleToggle = (allergen: Allergen) => {
    const isSelected = value.some((a) => a === allergen.code);

    if (isSelected) {
      onChange(value.filter((a) => a !== allergen.code));
    } else {
      onChange([...value, allergen.code]);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm">Allergeni</p>
      <div className="flex gap-2 flex-wrap">
        {ALLERGENS.map((category) => {
          const isActive = value.some((a) => a === category.code);

          return (
            <div
              key={category.code}
              onClick={() => handleToggle(category)}
              className={`rounded-xl border cursor-pointer transition-colors ${
                isActive
                  ? "border-primary bg-primary/20"
                  : "border-default bg-content2"
              }`}
            >
              <p className="p-2 text-sm">{category.label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
