import { Service } from "@/types/models";

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="flex flex-col gap-1 py-4">
      <div>
        <p className="font-semibold">{service.name}</p>
        {service.description && (
          <p className="text-foreground/70 text-sm">{service.description}</p>
        )}
      </div>
      <div className="flex flex-col gap-1 mt-2">
        {service.prices.map((price) => (
          <p key={price.label} className="text-sm">
            {price.label && `${price.label}: `}
            <span className="font-medium">{price.value.toFixed(2)}€</span>
          </p>
        ))}
      </div>
    </div>
  );
}
