"use client";

import { User } from "better-auth";
import { ChevronRight } from "lucide-react";
import UpdatePasswordModal from "./modals/UpdatePasswordModal";
import { useDisclosure } from "@heroui/react";

interface PersonalDetailsProps {
  user: User;
}

export default function PersonalDetails({ user }: PersonalDetailsProps) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  return (
    <>
      <div className="flex flex-col gap-2">
        <p>Dettagli personali</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
          <div className="select-none flex justify-between items-center bg-background border border-default rounded-xl p-2 hover:bg-background/80 transition-colors">
            <div>
              <p>Nome</p>
              <p className="text-sm text-foreground/80">{user.name}</p>
            </div>
            {/* <ChevronRight size={16} color="#00000080" /> */}
          </div>
          <div className="select-none flex justify-between items-center bg-background border border-default rounded-xl p-2 hover:bg-background/80 transition-colors">
            <div>
              <p>Email</p>
              <p className="text-sm text-foreground/80">{user.email}</p>
            </div>
            {/* <ChevronRight size={16} color="#00000080" /> */}
          </div>
          <div
            onClick={onOpen}
            className="select-none flex justify-between items-center cursor-pointer bg-background border border-default rounded-xl p-2 hover:bg-background/80 transition-colors"
          >
            <div>
              <p>Password</p>
              <p className="text-sm text-foreground/80">
                Cambia la tua password
              </p>
            </div>
            <ChevronRight size={16} color="#00000080" />
          </div>
        </div>
      </div>
      <UpdatePasswordModal isOpen={isOpen} onOpenChange={onOpenChange} />
    </>
  );
}
