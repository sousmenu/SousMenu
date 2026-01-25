import { ALLERGENS } from "@/utils/constants";

type AllergensSelectorProps = {
  value?: number[];
  onChange: (allergens: number[]) => void;
};

export function AllergensSelector({
  value = [],
  onChange,
}: AllergensSelectorProps) {
  const handleToggle = (id: number) => {
    if (value.includes(id)) {
      onChange(value.filter((v) => v !== id));
    } else {
      onChange([...value, id]);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm">Allergeni</p>
      <div className="flex gap-2 flex-wrap">
        {Array.from(ALLERGENS.entries(), ([id, label]) => ({
          id: id,
          label,
        })).map((allergen) => {
          const isActive = value.includes(allergen.id);

          return (
            <div
              key={allergen.id}
              onClick={() => handleToggle(allergen.id)}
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
