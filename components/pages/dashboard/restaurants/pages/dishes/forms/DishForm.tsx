"use client";

import { useForm, Controller, useFieldArray } from "react-hook-form";
import { Button } from "@heroui/button";
import { Input, Textarea } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { NumberInput } from "@heroui/number-input";
import { Switch } from "@heroui/switch";
import { IngredientsSelector } from "./IngredientsSelector";
import { Dish, Category, Ingredient, Price } from "@/types/models";
import { useRouter } from "next/navigation";
import { Check, Trash2, X } from "lucide-react";
import { createDish, updateDish } from "@/actions/products/dishes";

type FormValues = {
  name: string;
  category: string;
  ingredients: string[];
  description: string;
  status: boolean;
  prices: Price[];
};

interface DishFormProps {
  ingredientCategories: Category[];
  dishCategories: Category[];
  ingredients: Ingredient[];
  initialData?: Dish;
  restaurantId: string;
}

export function DishForm({
  ingredientCategories,
  dishCategories,
  ingredients,
  initialData,
  restaurantId,
}: DishFormProps) {
  const router = useRouter();
  const isEditMode = !!initialData;

  const { control, handleSubmit } = useForm<FormValues>({
    defaultValues: {
      name: initialData?.name ?? "",
      category: initialData?.category ?? "",
      description: initialData?.description ?? "",
      status: initialData?.status ?? true,
      ingredients: initialData?.ingredients,
      prices: initialData?.prices ?? [{ label: "", value: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "prices",
  });

  async function onSubmit(data: FormValues) {
    try {
      const result = isEditMode
        ? await updateDish(initialData._id, data, restaurantId)
        : await createDish(data, restaurantId);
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
                  Il piatto sarà utilizzabile nel menu
                </p>
              </div>
            </Switch>
          )}
        />
      </div>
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
                    minValue={0}
                    label="Prezzo"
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
        name="ingredients"
        control={control}
        defaultValue={[]}
        render={({ field }) => (
          <IngredientsSelector
            ingredientCategories={ingredientCategories}
            ingredients={ingredients}
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />
      <Button
        type="submit"
        color="primary"
        className="w-full md:w-min self-end"
      >
        {isEditMode ? "Modifica piatto" : "Crea piatto"}
      </Button>
    </form>
  );
}
