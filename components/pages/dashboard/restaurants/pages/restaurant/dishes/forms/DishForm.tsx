"use client";

import { useForm, Controller, useFieldArray } from "react-hook-form";
import { Button } from "@heroui/button";
import { Input, Textarea } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { NumberInput } from "@heroui/number-input";
import { Dish, Category, Price } from "@/types/models";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { createDish, updateDish } from "@/actions/products/dishes";
import { AllergensSelector } from "./AllergensSelector";
import { AllergenKey } from "@/utils/constants";
import { useState, useTransition } from "react";

type FormValues = {
  name: string;
  category: string;
  description: string;
  prices: Price[];
  allergens: AllergenKey[];
};

interface DishFormProps {
  dishCategories: Category[];
  initialData?: Dish;
  restaurantId: string;
}

export function DishForm({
  dishCategories,
  initialData,
  restaurantId,
}: DishFormProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const isEditMode = !!initialData;

  const { control, handleSubmit } = useForm<FormValues>({
    defaultValues: {
      name: initialData?.name ?? "",
      category: initialData?.category ?? "",
      description: initialData?.description ?? "",
      prices: initialData?.prices ?? [{ label: "", value: 0 }],
      allergens: initialData?.allergens ?? [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "prices",
  });

  async function onSubmit(data: FormValues) {
    if (isPending) return;

    startTransition(async () => {
      try {
        const result = isEditMode
          ? await updateDish(
              initialData!._id,
              { ...data, status: initialData!.status },
              restaurantId,
            )
          : await createDish(data, restaurantId);

        if (result.success) {
          router.back();
        }
      } catch (error) {
        console.error("Errore durante il salvataggio", error);
      }
    });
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
            placeholder="Inserisci il nome del piatto"
          />
        )}
        rules={{ required: "Il nome è obbligatorio" }}
      />
      <Controller
        control={control}
        name="category"
        rules={{ required: "La categoria è obbligatoria" }}
        render={({ field, fieldState: { invalid, error } }) => (
          <Select
            {...field}
            isRequired
            errorMessage={error?.message}
            validationBehavior="aria"
            isInvalid={invalid}
            selectedKeys={field.value ? [field.value] : []}
            items={dishCategories.map((category) => ({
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
      <Controller
        control={control}
        name="description"
        render={({ field, fieldState: { invalid, error } }) => (
          <Textarea
            {...field}
            label="Descrizione"
            labelPlacement="outside"
            placeholder="Inserisci la descrizione del piatto"
            isInvalid={invalid}
            errorMessage={error?.message}
            classNames={{
              base: "w-full lg:w-96",
              inputWrapper: "rounded-xl border border-default",
            }}
          />
        )}
      />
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
        {fields.map((field, index) => (
          <div key={field.id} className="flex lg:w-96 items-stretch">
            <div className="flex flex-col flex-1">
              <Controller
                control={control}
                name={`prices.${index}.value`}
                rules={{ required: "Prezzo obbligatorio" }}
                render={({ field, fieldState }) => (
                  <NumberInput
                    {...field}
                    label="Prezzo"
                    step={0.1}
                    isRequired
                    isInvalid={fieldState.invalid}
                    validationBehavior="aria"
                    startContent={
                      <div className="pointer-events-none flex items-center">
                        <span className="text-foreground text-small">€</span>
                      </div>
                    }
                    classNames={{
                      inputWrapper: `border border-default rounded-none rounded-tl-xl ${index == 0 && "rounded-tr-xl"} shadow-none`,
                      base: "w-full",
                    }}
                  />
                )}
              />
              <Controller
                control={control}
                name={`prices.${index}.label`}
                rules={
                  index > 0 ? { required: "Nota obbligatoria" } : undefined
                }
                render={({ field, fieldState }) => (
                  <Input
                    {...field}
                    label="Nota"
                    validationBehavior="aria"
                    isInvalid={fieldState.invalid}
                    isRequired={index > 0}
                    placeholder="Inserisci una nota"
                    classNames={{
                      base: "w-full",
                      inputWrapper: `border border-default border-t-0 rounded-none rounded-bl-xl ${index == 0 && "rounded-br-xl"} shadow-none`,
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
        isLoading={isPending}
        isDisabled={isPending}
      >
        {isEditMode ? "Modifica piatto" : "Crea piatto"}
      </Button>
    </form>
  );
}
