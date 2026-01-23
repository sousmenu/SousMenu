"use client";

import { useForm, Controller } from "react-hook-form";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { AllergensSelector } from "./AllergensSelector";
import { Allergen } from "@/utils/types";
import { CATEGORIES } from "@/utils/constants";

type FormValues = {
  name: string;
  allergens: Allergen;
};

export function IngredientForm() {
  const { control, register, handleSubmit } = useForm<FormValues>();

  const onSubmit = (data: FormValues) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 bg-background p-4 rounded-xl border border-default">
      <Input
        classNames={{
          mainWrapper: ["border", "border-default", "rounded-xl"],
          inputWrapper: ["bg-content2"],
          base: ["w-full", "lg:w-80"],
        }}
        label="Nome"
        labelPlacement="outside-top"
        placeholder="Inserisci il nome dell'ingrediente"
        {...register("name", { required: true })}
      />
      <Select
        items={CATEGORIES.map((category) => ({
          key: category.code,
          label: category.label,
        }))}
        classNames={{
          mainWrapper: ["border", "border-default", "rounded-xl"],
          base: ["w-full", "lg:w-80"],
          trigger: ["bg-content2"]
        }}
        label="Categoria"
        labelPlacement="outside-top"
        placeholder="Seleziona una categoria"
      >
        {(category) => <SelectItem>{category.label}</SelectItem>}
      </Select>
      <Controller
        name="allergens"
        control={control}
        rules={{ required: true }}
        render={({ field }) => (
          <AllergensSelector value={field.value} onChange={field.onChange} />
        )}
      />
      <Button type="submit" color="primary" className="w-full md:w-min self-end">
        Crea ingrediente
      </Button>
    </form>
  );
}
