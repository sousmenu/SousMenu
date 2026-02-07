import { Extra } from "@/types/models";
import { Modal, ModalBody, ModalContent, ModalFooter } from "@heroui/modal";
import { Button } from "@heroui/button";
import { useState } from "react";
import { useParams } from "next/navigation";
import { deleteService } from "@/actions/products/services";
import { deleteExtra } from "@/actions/products/extras";

interface DeleteExtraModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  extra: Extra | null;
}

export default function DeleteExtraModal({
  isOpen,
  onOpenChange,
  extra,
}: DeleteExtraModalProps) {
  const params = useParams();
  const restaurantId = params.restaurantId as string;

  const [isLoading, setIsLoading] = useState(false);

  async function handleDelete(onClose: () => void) {
    if (!extra?._id) return;

    setIsLoading(true);
    try {
      const result = await deleteExtra(extra._id, restaurantId);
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
              <p className="font-semibold text-lg">Elimina supplemento</p>
              <p>
                Sei sicuro di voler eliminare il supplemento? Ricorda che questa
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
