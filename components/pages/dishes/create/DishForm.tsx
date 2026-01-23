"use client";

import { useForm, Controller } from "react-hook-form";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { DISH_CATEGORIES } from "@/utils/constants";
import { NumberInput } from "@heroui/react";
import { IngredientsSelector } from "./IngredientsSelector";

type FormValues = {
  name: string;
  category: string;
  ingredients: string[];
  price: number;
};

export function DishForm() {
  const { control, handleSubmit } = useForm<FormValues>();

  const onSubmit = (data: FormValues) => {
    console.log(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 bg-background p-4 rounded-xl border border-default"
    >
      <Controller
        control={control}
        name="name"
        render={({
          field: { name, value, onChange, onBlur, ref },
          fieldState: { invalid, error },
        }) => (
          <Input
            ref={ref}
            isRequired
            errorMessage={error?.message}
            validationBehavior="aria" // Let React Hook Form handle validation instead of the browser.
            isInvalid={invalid}
            label="Nome"
            name={name}
            value={value}
            onBlur={onBlur}
            onChange={onChange}
            classNames={{
              inputWrapper: [
                "bg-content2",
                "border",
                "border-default",
                "rounded-xl",
              ],
              base: ["w-full", "lg:w-80"],
            }}
            labelPlacement="outside-top"
            placeholder="Inserisci il nome del piatto"
          />
        )}
        rules={{ required: "Il nome è obbligatorio" }}
      />
      <Controller
        control={control}
        name="category"
        render={({
          field: { name, value, onChange, onBlur, ref },
          fieldState: { invalid, error },
        }) => (
          <Select
            ref={ref}
            isRequired
            errorMessage={error?.message}
            validationBehavior="aria" // Let React Hook Form handle validation instead of the browser.
            isInvalid={invalid}
            name={name}
            value={value}
            onBlur={onBlur}
            onChange={onChange}
            items={DISH_CATEGORIES.map((category) => ({
              key: category.code,
              label: category.label,
            }))}
            classNames={{
              base: ["w-full", "lg:w-80"],
              trigger: ["border", "border-default", "rounded-xl"],
            }}
            label="Categoria"
            labelPlacement="outside-top"
            placeholder="Seleziona una categoria"
          >
            {(category) => <SelectItem>{category.label}</SelectItem>}
          </Select>
        )}
        rules={{ required: "La categoria è obbligatoria." }}
      />
      <Controller
        control={control}
        name="price"
        render={({
          field: { name, value, onChange, onBlur, ref },
          fieldState: { invalid, error },
        }) => (
          <NumberInput
            ref={ref}
            isRequired
            minValue={0}
            errorMessage={error?.message}
            validationBehavior="aria" // Let React Hook Form handle validation instead of the browser.
            isInvalid={invalid}
            label="Prezzo"
            name={name}
            value={value}
            onBlur={onBlur}
            onChange={onChange}
            startContent={
              <div className="pointer-events-none flex items-center">
                <span className="text-foreground text-small">€</span>
              </div>
            }
            classNames={{
              inputWrapper: [
                "bg-content2",
                "border",
                "border-default",
                "rounded-xl",
              ],
              base: ["w-full", "lg:w-80"],
            }}
            labelPlacement="outside-top"
            placeholder="Inserisci il prezzo del piatto"
          />
        )}
        rules={{ required: "Il prezzo è obbligatorio" }}
      />
      <Controller
        name="ingredients"
        control={control}
        defaultValue={[]}
        render={({ field }) => (
          <IngredientsSelector value={field.value} onChange={field.onChange} />
        )}
      />
      <Button
        type="submit"
        color="primary"
        className="w-full md:w-min self-end"
      >
        Crea piatto
      </Button>
    </form>
  );
}
