import { forwardRef } from "react";
import {
  Input as HeroInput,
  InputProps as HeroInputProps,
} from "@heroui/input";

type Props = HeroInputProps;

const Input = forwardRef<HTMLInputElement, Props>((props, ref) => {
  return (
    <HeroInput
      ref={ref}
      validationBehavior="aria"
      labelPlacement="outside-top"
      classNames={{
        inputWrapper: ["bg-content2", "border", "border-default", "rounded-2xl"],
        base: ["w-full", "lg:w-96"],
      }}
      {...props}
    />
  );
});

Input.displayName = "Input";

export default Input;
