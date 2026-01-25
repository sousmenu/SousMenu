import { ALLERGENS } from "@/utils/constants";
import { Allergen } from "@/utils/types";

type AllergensSelectorProps = {
  value?: string[];
  onChange: (allergens: string[]) => void;
  allergens: Allergen[];
};

export function AllergensSelector({
  value = [],
  onChange,
  allergens,
}: AllergensSelectorProps) {
  const handleToggle = (allergen: Allergen) => {
    const isSelected = value.some((a) => a === allergen._id);

    if (isSelected) {
      onChange(value.filter((a) => a !== allergen._id));
    } else {
      onChange([...value, allergen._id]);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm">Allergeni</p>
      <div className="flex gap-2 flex-wrap">
        {allergens.map((allergen) => {
          const isActive = value.some((a) => a === allergen._id);

          return (
            <div
              key={allergen._id}
              onClick={() => handleToggle(allergen)}
              className={`rounded-xl border cursor-pointer transition-colors ${
                isActive
                  ? "border-primary bg-primary/20"
                  : "border-default bg-content2"
              }`}
            >
              <p className="p-2 text-sm">{allergen.label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
