import { Service } from "@/types/models";

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="p-4">
      <p className="font-semibold text-lg">{service.name}</p>
      <div className="flex flex-col gap-1">
        {service.description && <p className="text-foreground/70">{service.description}</p>}
        <p>{service.price} €</p>
      </div>
    </div>
  );
}
