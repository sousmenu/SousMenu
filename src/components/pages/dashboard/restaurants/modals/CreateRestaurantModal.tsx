import { Modal, ModalBody, ModalContent } from "@heroui/modal";
import { CreateRestaurantForm } from "../forms/CreateRestaurantForm";

interface CreateRestaurantModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export default function CreateRestaurantModal({
  isOpen,
  onOpenChange,
}: CreateRestaurantModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      classNames={{ body: ["p-4"] }}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalBody>
              <p className="font-semibold text-lg">Crea ristorante</p>
              <CreateRestaurantForm onClose={onClose} />
            </ModalBody>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
