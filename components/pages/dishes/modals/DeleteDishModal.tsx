import { deleteDish } from "@/actions/dishes";
import { deleteIngredient } from "@/actions/ingredients";
import { Dish } from "@/utils/types";
import { Modal, ModalBody, ModalContent, ModalFooter } from "@heroui/modal";
import { Button } from "@heroui/react";
import { useState } from "react";

interface DeleteDishModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  dish: Dish | null;
}

export default function DeleteDishModal({
  isOpen,
  onOpenChange,
  dish,
}: DeleteDishModalProps) {
  const [isLoading, setIsLoading] = useState(false);

  async function handleDelete(onClose: () => void) {
    if (!dish?._id) return;

    setIsLoading(true);
    try {
      const result = await deleteDish(dish._id);
      if (result.success) {
        onClose();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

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
              <p className="font-semibold text-lg">Elimina piatto</p>
              <p>
                Sei sicuro di voler eliminare il piatto? Ricorda che questa
                operazione è irreversibile
              </p>
            </ModalBody>
            <ModalFooter>
              <Button onPress={onClose} disabled={isLoading}>
                Annulla
              </Button>
              <Button
                onPress={() => handleDelete(onClose)}
                color="danger"
                className="text-background"
                isLoading={isLoading}
              >
                Elimina
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
