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
      <p className="text-sm mt-2">{extra.price.toFixed(2)}€</p>
    </div>
  );
}
