"use client";

import { signOut } from "@/features/auth/actions";
import { addToast } from "@heroui/toast";
import { Spinner } from "@heroui/spinner";
import { ChevronRight } from "lucide-react";
import { useState } from "react";

export default function ManageAccount() {
  const [isPending, setIsPending] = useState<string | null>(null);

  async function handleSignOut() {
    if (isPending) return;

    setIsPending("signOut");
    await signOut();
    setIsPending(null);
  }

  return (
    <div className="flex flex-col gap-2">
      <p>Gestisci account</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
        <ManageAccountCard
          label="Esci"
          description="Esci temporaneamente dall'account"
          onClick={handleSignOut}
          isPending={isPending == "signOut"}
        />
      </div>
    </div>
  );
}

interface ManageAccountCardProps {
  label: string;
  description: string;
  onClick: () => void;
  isPending: boolean;
}

function ManageAccountCard({
  label,
  description,
  onClick,
  isPending,
}: ManageAccountCardProps) {
  return (
    <div
      onClick={onClick}
      className="select-none flex justify-between items-center border border-default bg-background rounded-xl p-2 transition-colors cursor-pointer hover:border-primary/50"
    >
      <div>
        <p>{label}</p>
        <p className="text-sm text-default-600">{description}</p>
      </div>
      {!isPending ? (
        <ChevronRight size={16} className="text-default-600" />
      ) : (
        <Spinner color="primary" size="sm" />
      )}
    </div>
  );
}
