import { Extra } from "@/types/models";

interface ExtraCardProps {
  extra: Extra;
}

export default function ExtraCard({ extra }: ExtraCardProps) {
  return (
    <div className="p-4">
      <p className="font-semibold text-lg">{extra.name}</p>
      <div className="flex flex-col gap-1">
        {extra.description && <p className="text-foreground/70">{extra.description}</p>}
        <p>{extra.price} €</p>
      </div>
    </div>
  );
}
