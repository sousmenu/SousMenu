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
        base: "w-full",
        inputWrapper: "bg-content2 border border-default rounded-xl",
      }}
      {...props}
    />
  );
});

Input.displayName = "Input";

export default Input;
