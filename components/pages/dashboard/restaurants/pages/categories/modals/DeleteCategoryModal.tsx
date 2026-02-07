import { Category } from "@/types/models";
import { Modal, ModalBody, ModalContent, ModalFooter } from "@heroui/modal";
import { Button } from "@heroui/button";
import { useState } from "react";
import { useParams } from "next/navigation";
import { deleteCategory } from "@/actions/categories/categories";

interface DeleteCategoryModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  category: Category | null;
}

export default function DeleteCategoryModal({
  isOpen,
  onOpenChange,
  category,
}: DeleteCategoryModalProps) {
  const params = useParams();
  const restaurantId = params.restaurantId as string;

  const [isLoading, setIsLoading] = useState(false);

  async function handleDelete(onClose: () => void) {
    if (!category?._id) return;

    setIsLoading(true);
    try {
      const result = await deleteCategory(
        category._id,
        restaurantId,
        category.type,
      );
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
              <p className="font-semibold text-lg">Elimina categoria</p>
              <p>
                Sei sicuro di voler eliminare la categoria? Ricorda che questa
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
