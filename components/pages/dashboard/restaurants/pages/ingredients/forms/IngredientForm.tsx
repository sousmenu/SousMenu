"use client";

import { useForm, Controller } from "react-hook-form";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { Switch } from "@heroui/switch";
import { Check, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { createIngredient, updateIngredient } from "@/actions/ingredients/ingredients";
import { Category, Ingredient } from "@/types/models";
import { AllergensSelector } from "./AllergensSelector";

type FormValues = {
  name: string;
  category: string;
  status: boolean;
  allergens: number[];
};

interface IngredientFormProps {
  restaurantId: string;
  initialData?: Ingredient;
  ingredientCategories: Category[];
}

export function IngredientForm({
  restaurantId,
  initialData,
  ingredientCategories,
}: IngredientFormProps) {
  const router = useRouter();
  const isEditMode = !!initialData;

  const { control, handleSubmit } = useForm<FormValues>({
    defaultValues: {
      name: initialData?.name ?? "",
      category: initialData?.category ?? "",
      status: initialData?.status ?? true,
      allergens: initialData?.allergens ?? [],
    },
  });

  async function onSubmit(data: FormValues) {
    try {
      const result = isEditMode
        ? await updateIngredient(initialData._id, data, restaurantId)
        : await createIngredient(data, restaurantId);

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
        rules={{ required: "Il nome è obbligatorio" }}
        render={({ field, fieldState: { invalid, error } }) => (
          <Input
            {...field}
            isRequired
            errorMessage={error?.message}
            validationBehavior="aria"
            isInvalid={invalid}
            label="Nome"
            labelPlacement="outside-top"
            placeholder="Inserisci il nome dell'ingrediente"
            classNames={{
              inputWrapper: [
                "bg-content2",
                "border",
                "border-default",
                "rounded-xl",
              ],
              base: ["w-full", "lg:w-96"],
            }}
          />
        )}
      />
      <Controller
        control={control}
        name="category"
        rules={{ required: "La categoria è obbligatoria." }}
        render={({ field, fieldState: { invalid, error } }) => (
          <Select
            {...field}
            isRequired
            errorMessage={error?.message}
            validationBehavior="aria"
            isInvalid={invalid}
            selectedKeys={field.value ? [field.value] : []}
            items={ingredientCategories.map((category) => ({
              key: category._id,
              label: category.name,
            }))}
            label="Categoria"
            labelPlacement="outside-top"
            placeholder="Seleziona una categoria"
            classNames={{
              base: "w-full lg:w-96",
              trigger: ["border", "border-default", "rounded-xl"],
            }}
          >
            {(category) => (
              <SelectItem key={category.key}>{category.label}</SelectItem>
            )}
          </Select>
        )}
      />
      <div className="flex flex-col gap-2">
        <p className="text-sm">Stato</p>
        <Controller
          control={control}
          name="status"
          render={({ field }) => (
            <Switch
              isSelected={field.value}
              onValueChange={field.onChange}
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
        render={({ field }) => (
          <AllergensSelector value={field.value} onChange={field.onChange} />
        )}
      />
      <Button
        type="submit"
        color="primary"
        className="w-full md:w-min self-end"
      >
        {isEditMode ? "Modifica ingrediente" : "Crea ingrediente"}
      </Button>
    </form>
  );
}
