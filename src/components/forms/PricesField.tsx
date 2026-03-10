"use client";

import {
  useFieldArray,
  Controller,
  Control,
  FieldErrors,
} from "react-hook-form";
import { NumberInput } from "@heroui/number-input";
import { Input } from "@heroui/input";
import { Trash2 } from "lucide-react";

interface PricesFieldProps {
  control: Control<any>;
  name?: string;
  errors?: FieldErrors<any>;
}

export function PricesField({
  control,
  name = "prices",
  errors,
}: PricesFieldProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name,
  });

  const fieldErrors = errors?.[name] as any;
  let firstErrorMessage = "";

  if (fieldErrors) {
    if (Array.isArray(fieldErrors)) {
      const firstErrorObj = fieldErrors.find((err) => err !== undefined);
      if (firstErrorObj) {
        firstErrorMessage =
          firstErrorObj.value?.message || firstErrorObj.label?.message;
      }
    } else {
      firstErrorMessage = fieldErrors.message;
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between items-center lg:w-96">
        <p className="text-sm">Prezzi</p>
        <p
          onClick={() => append({ label: "", value: 0 })}
          className="text-sm underline hover:text-primary transition-colors cursor-pointer"
        >
          Aggiungi
        </p>
      </div>
      <div className="flex flex-col gap-3">
        {fields.map((field, index) => (
          <div key={field.id} className="flex lg:w-96 items-stretch">
            <div className="flex flex-col flex-1">
              <Controller
                control={control}
                name={`${name}.${index}.value`}
                render={({ field, fieldState }) => (
                  <NumberInput
                    name={field.name}
                    ref={field.ref}
                    onBlur={field.onBlur}
                    value={field.value}
                    onValueChange={(val) => field.onChange(val)}
                    label="Prezzo"
                    step={0.1}
                    isRequired
                    isInvalid={fieldState.invalid}
                    onKeyDown={(e) => {
                      if (e.key === ",") {
                        e.preventDefault();
                        const input = e.currentTarget as HTMLInputElement;
                        const start = input.selectionStart ?? 0;
                        const end = input.selectionEnd ?? 0;
                        input.setRangeText(".", start, end, "end");
                        input.dispatchEvent(
                          new InputEvent("input", {
                            bubbles: true,
                            data: ".",
                            inputType: "insertText",
                          }),
                        );
                      }
                    }}
                    validationBehavior="aria"
                    startContent={
                      <div className="pointer-events-none flex items-center">
                        <span className="text-foreground text-small">€</span>
                      </div>
                    }
                    classNames={{
                      inputWrapper: `border border-default rounded-none rounded-tl-xl ${
                        index === 0 && "rounded-tr-xl"
                      } shadow-none`,
                      base: "w-full",
                    }}
                  />
                )}
              />
              <Controller
                control={control}
                name={`${name}.${index}.label`}
                render={({ field, fieldState }) => (
                  <Input
                    {...field}
                    value={field.value ?? ""}
                    label="Nota"
                    validationBehavior="aria"
                    isInvalid={fieldState.invalid}
                    isRequired={fields.length > 1}
                    placeholder="Inserisci una nota"
                    classNames={{
                      base: "w-full",
                      inputWrapper: `border border-default border-t-0 rounded-none rounded-bl-xl ${
                        index === 0 && "rounded-br-xl"
                      } shadow-none`,
                    }}
                  />
                )}
              />
            </div>
            {index > 0 && (
              <div
                onClick={() => remove(index)}
                className="flex items-center px-4 bg-content2 rounded-r-xl border border-default border-l-0 cursor-pointer hover:bg-content/80 transition-colors"
              >
                <Trash2 size={16} />
              </div>
            )}
          </div>
        ))}
      </div>
      {firstErrorMessage && (
        <p className="text-tiny text-danger mt-1">{firstErrorMessage}</p>
      )}
    </div>
  );
}
