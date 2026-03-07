import Modal from "@/components/modals/Modal";
import { UpdatePasswordForm } from "./UpdatePasswordForm";

interface UpdatePasswordModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onClose: () => void;
}

export default function UpdatePasswordModal({
  isOpen,
  onOpenChange,
  onClose,
}: UpdatePasswordModalProps) {
  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
      <div>
        <p className="font-medium text-lg">Modifica password</p>
        <p className="text-sm text-default-600">
          Cambia la password del tuo account
        </p>
      </div>
      <UpdatePasswordForm onClose={onClose} />
    </Modal>
  );
}
