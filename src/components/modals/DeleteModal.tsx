"use client";

import { Button } from "@heroui/button";
import Modal from "./Modal";

interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenChange: () => void;
  onConfirm: () => void;
  title: string;
  itemName: string;
  isLoading?: boolean;
}

export default function DeleteModal({
  isOpen,
  onClose,
  onOpenChange,
  onConfirm,
  title,
  itemName,
  isLoading,
}: DeleteModalProps) {
  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
      <div>
        <p className="font-medium text-lg">{title}</p>
        <p className="text-sm text-default-600">
          Sei sicuro di voler eliminare <strong>{itemName}</strong>? Questa
          azione non può essere annullata.
        </p>
      </div>
      <div className="flex justify-end gap-2">
        <Button variant="light" onPress={onClose} isDisabled={isLoading} radius="lg">
          Annulla
        </Button>
        <Button color="danger" onPress={onConfirm} isLoading={isLoading} radius="lg">
          Elimina
        </Button>
      </div>
    </Modal>
  );
}
