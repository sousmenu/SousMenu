"use client";

import { useState } from "react";
import { InputProps } from "@heroui/input";
import { Eye, EyeClosed } from "lucide-react";
import Input from "../forms/Input";

export default function PasswordInput(props: InputProps) {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => setIsVisible((prev) => !prev);

  return (
    <Input
      {...props}
      type={isVisible ? "text" : "password"}
      endContent={
        <button
          type="button"
          onClick={toggleVisibility}
          className="focus:outline-none cursor-pointer"
          aria-label={isVisible ? "Nascondi password" : "Mostra password"}
        >
          {isVisible ? (
            <Eye className="text-default-400" size={20} />
          ) : (
            <EyeClosed className="text-default-400" size={20} />
          )}
        </button>
      }
    />
  );
}
