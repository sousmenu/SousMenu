import { ReactNode } from "react";
import { Inbox } from "lucide-react";

interface EmptyStateProps {
  description?: string;
  icon?: ReactNode;
}

export default function EmptyState({
  description = "Nessun contenuto trovato",
  icon = <Inbox className="text-default-600" size={28} />,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col gap-1 items-center justify-center p-10 text-center">
      {icon}
      <p className="text-default-600 text-sm">{description}</p>
    </div>
  );
}
