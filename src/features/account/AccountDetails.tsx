"use client";

import { User } from "better-auth";
import { useDisclosure } from "@heroui/react";
import { ChevronRight } from "lucide-react";
import UpdatePasswordModal from "./UpdatePasswordModal";

interface AccountDetailsProps {
  user: User;
}

export default function AccountDetails({ user }: AccountDetailsProps) {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();

  return (
    <>
      <div className="flex flex-col gap-2">
        <p>Dettagli personali</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
          <AccountDetailCard
            label="Nome"
            value={user.name}
            onClick={() => alert("Funzionalità non ancora disponibile")}
          />
          <AccountDetailCard
            label="Email"
            value={user.email}
            onClick={() => alert("Funzionalità non ancora disponibile")}
          />
          <AccountDetailCard
            label="Password"
            value="Cambia la tua password"
            onClick={onOpen}
          />
        </div>
      </div>
      <UpdatePasswordModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        onClose={onClose}
      />
    </>
  );
}

interface AccountDetailCardProps {
  label: string;
  value: string;
  onClick: () => void;
}

function AccountDetailCard({ label, value, onClick }: AccountDetailCardProps) {
  return (
    <div
      onClick={onClick}
      className="select-none flex justify-between items-center border border-default bg-background rounded-xl p-2 transition-colors cursor-pointer hover:border-primary/50"
    >
      <div>
        <p>{label}</p>
        <p className="text-sm text-default-600">{value}</p>
      </div>
      <ChevronRight size={16} className="text-default-600" />
    </div>
  );
}
