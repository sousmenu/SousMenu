import { useState } from "react";
import { useDisclosure } from "@heroui/modal";

type DeleteAction = (
  id: string,
  restaurantId: string,
) => Promise<{ success: boolean }>;

export function useDeleteModal<T extends { _id: string; name: string }>(
  deleteAction: DeleteAction,
  restaurantId: string,
) {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();
  const [selectedItem, setSelectedItem] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const openModal = (item: T) => {
    setSelectedItem(item);
    onOpen();
  };

  const handleConfirm = async () => {
    if (!selectedItem?._id) return;

    setIsLoading(true);
    try {
      const result = await deleteAction(selectedItem._id, restaurantId);
      if (result.success) {
        onClose();
        setSelectedItem(null);
      }
    } catch (error) {
      console.error("Errore durante l'eliminazione:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isOpen,
    onClose,
    onOpenChange,
    selectedItem,
    isLoading,
    openModal,
    handleConfirm,
  };
}
