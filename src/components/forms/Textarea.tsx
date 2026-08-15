import {
  Textarea as HeroTextarea,
  TextAreaProps as HeroTextAreaProps,
} from "@heroui/input";
import { forwardRef } from "react";

type Props = HeroTextAreaProps;

const Textarea = forwardRef<HTMLTextAreaElement, Props>((props, ref) => {
  return (
    <HeroTextarea
      ref={ref}
      labelPlacement="outside"
      classNames={{
        base: "w-full lg:w-96",
        inputWrapper: "rounded-2xl border border-default",
      }}
      {...props}
    />
  );
});

Textarea.displayName = "Textarea";

export default Textarea;
