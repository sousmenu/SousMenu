import { Modal as HeroModal, ModalContent, ModalBody } from "@heroui/modal";
import React, { ReactNode } from "react";

interface ModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  children: ReactNode;
}

export default function Modal({ children, onOpenChange, isOpen }: ModalProps) {
  return (
    <HeroModal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      classNames={{ body: "p-4" }}
    >
      <ModalContent>
        <ModalBody>{children}</ModalBody>
      </ModalContent>
    </HeroModal>
  );
}
