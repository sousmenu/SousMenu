import { Drink } from "@/types/models";
import { Modal, ModalBody, ModalContent, ModalFooter } from "@heroui/modal";
import { Button } from "@heroui/button";
import { useState } from "react";
import { useParams } from "next/navigation";
import { deleteDrink } from "@/actions/products/drinks";

interface DeleteDrinkModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  drink: Drink | null;
}

export default function DeleteDrinkModal({
  isOpen,
  onOpenChange,
  drink,
}: DeleteDrinkModalProps) {
  const params = useParams();
  const restaurantId = params.restaurantId as string;

  const [isLoading, setIsLoading] = useState(false);

  async function handleDelete(onClose: () => void) {
    if (!drink?._id) return;

    setIsLoading(true);
    try {
      const result = await deleteDrink(drink._id, restaurantId);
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
              <p className="font-semibold text-lg">Elimina bevanda</p>
              <p>
                Sei sicuro di voler eliminare la bevanda? Ricorda che questa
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
