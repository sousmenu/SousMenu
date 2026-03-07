import Modal from "@/components/modals/Modal";
import { CreateRestaurantForm } from "./CreateRestaurantForm";

interface CreateRestaurantModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onClose: () => void;
}

export default function CreateRestaurantModal({
  isOpen,
  onOpenChange,
  onClose,
}: CreateRestaurantModalProps) {
  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
      <div>
        <p className="font-medium text-lg">Crea ristorante</p>
        <p className="text-sm text-default-600">
          Crea un ristorante e inizia a gestire il suo menu
        </p>
      </div>
      <CreateRestaurantForm onSuccess={onClose} />
    </Modal>
  );
}
