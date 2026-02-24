import { Modal, ModalBody, ModalContent } from "@heroui/modal";
import { UpdatePasswordForm } from "../forms/UpdatePasswordForm";

interface UpdatePasswordModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export default function UpdatePasswordModal({
  isOpen,
  onOpenChange,
}: UpdatePasswordModalProps) {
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
              <p className="font-semibold text-lg">Modifica password</p>
              <UpdatePasswordForm onClose={onClose} />
            </ModalBody>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
