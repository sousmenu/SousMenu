"use client";

import { useForm, Controller } from "react-hook-form";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { AllergensSelector } from "../AllergensSelector";
import { INGREDIENT_CATEGORIES } from "@/utils/constants";
import { createIngredient, updateIngredient } from "@/actions/ingredients";
import { useRouter } from "next/navigation";
import { Allergen, Ingredient, IngredientCategory } from "@/utils/types";
import { Switch } from "@heroui/switch";
import { Check, X } from "lucide-react";

type FormValues = {
  name: string;
  category: string;
  status: boolean;
  allergens: string[];
};

interface EditIngredientFormProps {
  ingredientCategories: IngredientCategory[];
  allergens: Allergen[];
  initialData: Ingredient;
}

export function EditIngredientForm({
  ingredientCategories,
  allergens,
  initialData,
}: EditIngredientFormProps) {
  const router = useRouter();
  const { control, handleSubmit } = useForm<FormValues>({
    defaultValues: {
      name: initialData.name,
      category: initialData.category,
      status: initialData.status,
      allergens: initialData.allergens,
    },
  });

  async function onSubmit(data: FormValues) {
    try {
      const result = await updateIngredient(initialData._id, { ...data });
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
              base: ["w-full", "lg:w-96"],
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
            selectedKeys={[value]}
            onBlur={onBlur}
            onChange={onChange}
            items={ingredientCategories.map((category) => ({
              key: category._id,
              label: category.label,
            }))}
            classNames={{
              base: "w-full lg:w-96",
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
      <div className="flex flex-col gap-2">
        <p className="text-sm">Stato</p>
        <Controller
          control={control}
          name="status"
          render={({ field: { name, value, onChange, onBlur, ref } }) => (
            <Switch
              ref={ref}
              name={name}
              isSelected={value}
              onValueChange={onChange}
              onBlur={onBlur}
              color="success"
              classNames={{
                base: [
                  "inline-flex flex-row-reverse w-full max-w-full lg:max-w-96 m-0",
                  "p-2 border border-default rounded-xl bg-content2",
                  "justify-between cursor-pointer",
                ],
                label: "w-full",
                wrapper: "bg-danger",
              }}
              startContent={<Check color="#EEEEEE" />}
              endContent={<X color="#EEEEEE" />}
            >
              <div className="flex flex-col gap-1">
                <p className="text-sm">Disponibile</p>
                <p className="text-foreground text-xs">
                  L'ingrediente sarà utilizzabile nel menu
                </p>
              </div>
            </Switch>
          )}
        />
      </div>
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
        Modifica ingrediente
      </Button>
    </form>
  );
}
