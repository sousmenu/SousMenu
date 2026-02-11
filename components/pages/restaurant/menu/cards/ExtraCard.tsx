import { Extra } from "@/types/models";

interface ExtraCardProps {
  extra: Extra;
}

export default function ExtraCard({ extra }: ExtraCardProps) {
  return (
    <div className="flex flex-col gap-1 py-4">
      <div>
        <p className="font-semibold">{extra.name}</p>
        {extra.description && (
          <p className="text-foreground/70 text-sm">{extra.description}</p>
        )}
      </div>
      <div className="flex flex-col gap-1 mt-2">
        {extra.prices.map((price) => (
          <p key={price.label} className="text-sm">
            {price.label && `${price.label}: `}
            {price.value.toFixed(2)}€
          </p>
        ))}
      </div>
    </div>
  );
}
