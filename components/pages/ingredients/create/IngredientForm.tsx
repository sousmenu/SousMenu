"use client";

import { useForm, Controller } from "react-hook-form";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { AllergensSelector } from "./AllergensSelector";
import { INGREDIENT_CATEGORIES } from "@/utils/constants";
import { createIngredient } from "@/actions/ingredients";
import { useRouter } from "next/navigation";
import { Allergen } from "@/utils/types";

type FormValues = {
  name: string;
  category: string;
  allergens: string[];
};

interface IngredientFormProps {
  allergens: Allergen[];
}

export function IngredientForm({ allergens }: IngredientFormProps) {
  const router = useRouter();
  const { control, handleSubmit } = useForm<FormValues>();

  async function onSubmit(data: FormValues) {
    try {
      const result = await createIngredient({ ...data, status: "available" });
      if (result.success) {
        router.back();
      }
    } catch (error) {
      console.error("Errore durante il salvataggio", error);
    }
  }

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
            placeholder="Inserisci il nome dell'ingrediente"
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
            items={INGREDIENT_CATEGORIES.map((category) => ({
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
        name="allergens"
        control={control}
        defaultValue={[]}
        render={({ field }) => (
          <AllergensSelector
            value={field.value}
            onChange={field.onChange}
            allergens={allergens}
          />
        )}
      />
      <Button
        type="submit"
        color="primary"
        className="w-full md:w-min self-end"
      >
        Crea ingrediente
      </Button>
    </form>
  );
}
