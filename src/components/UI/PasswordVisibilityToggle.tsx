import { Eye, EyeClosed } from "lucide-react";
import React from "react";

interface PasswordVisibilityToggleProps {
  isVisible: boolean;
  handleToggle: () => void;
}

export default function PasswordVisibilityToggle({
  isVisible,
  handleToggle,
}: PasswordVisibilityToggleProps) {
  return (
    <button
      type="button"
      onClick={handleToggle}
      className="focus:outline-none cursor-pointer"
      aria-label={isVisible ? "Nascondi password" : "Mostra password"}
    >
      {isVisible ? (
        <Eye className="text-default-400" size={20} />
      ) : (
        <EyeClosed className="text-default-400" size={20} />
      )}
    </button>
  );
}
