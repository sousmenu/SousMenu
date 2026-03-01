import { Inbox } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="flex flex-col gap-1 items-center">
      <Inbox color="#52525b" size={32} />
      <p className="text-default-600 text-sm md:text-base">
        Nessun ristorante trovato.
      </p>
    </div>
  );
}
