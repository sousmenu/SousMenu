"use client";

import { useState } from "react";
import { Input, InputProps } from "@heroui/input";
import { Eye, EyeClosed } from "lucide-react";

export default function PasswordInput(props: InputProps) {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => setIsVisible((prev) => !prev);

  return (
    <Input
      {...props}
      type={isVisible ? "text" : "password"}
      validationBehavior="aria"
      labelPlacement="outside-top"
      classNames={{
        inputWrapper: [
          "bg-content2",
          "border",
          "border-default",
          "rounded-2xl",
        ],
        base: ["w-full"],
      }}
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
