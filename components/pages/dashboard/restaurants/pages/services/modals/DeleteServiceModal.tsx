import { Service } from "@/types/models";
import { Modal, ModalBody, ModalContent, ModalFooter } from "@heroui/modal";
import { Button } from "@heroui/button";
import { useState } from "react";
import { useParams } from "next/navigation";
import { deleteService } from "@/actions/products/services";

interface DeleteServiceModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  service: Service | null;
}

export default function DeleteServiceModal({
  isOpen,
  onOpenChange,
  service,
}: DeleteServiceModalProps) {
  const params = useParams();
  const restaurantId = params.restaurantId as string;

  const [isLoading, setIsLoading] = useState(false);

  async function handleDelete(onClose: () => void) {
    if (!service?._id) return;

    setIsLoading(true);
    try {
      const result = await deleteService(service._id, restaurantId);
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
              <p className="font-semibold text-lg">Elimina servizio</p>
              <p>
                Sei sicuro di voler eliminare il servizio? Ricorda che questa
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
