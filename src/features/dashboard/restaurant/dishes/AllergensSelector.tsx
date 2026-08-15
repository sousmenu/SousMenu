import { AllergenKey, ALLERGENS } from "@/utils/constants";

type AllergensSelectorProps = {
  value?: AllergenKey[];
  onChange: (allergens: AllergenKey[]) => void;
};

export function AllergensSelector({
  value = [],
  onChange,
}: AllergensSelectorProps) {
  const handleToggle = (id: AllergenKey) => {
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
        {Object.entries(ALLERGENS).map(([key, data]) => {
          const isActive = value.includes(key as AllergenKey);

          return (
            <div
              key={key}
              onClick={() => handleToggle(key as AllergenKey)}
              className={`rounded-2xl border cursor-pointer transition-colors ${
                isActive
                  ? "border-primary bg-primary/20"
                  : "border-default bg-content2"
              }`}
            >
              <p className="p-2 text-sm">{data.label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
