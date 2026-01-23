"use client";

import { useForm, Controller } from "react-hook-form";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { DISH_CATEGORIES } from "@/utils/constants";
import { NumberInput } from "@heroui/react";
import { IngredientsSelector } from "../../dishes/create/IngredientsSelector";
import { DishesSelector } from "./DishesSelector";

type FormValues = {
  name: string;
  dishes: string[];
};

export function MenuForm() {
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
            placeholder="Inserisci il nome del menu"
          />
        )}
        rules={{ required: "Il nome è obbligatorio" }}
      />
      <Controller
        name="dishes"
        control={control}
        defaultValue={[]}
        render={({ field }) => (
          <DishesSelector value={field.value} onChange={field.onChange} />
        )}
      />
      <Button
        type="submit"
        color="primary"
        className="w-full md:w-min self-end"
      >
        Crea menu
      </Button>
    </form>
  );
}
