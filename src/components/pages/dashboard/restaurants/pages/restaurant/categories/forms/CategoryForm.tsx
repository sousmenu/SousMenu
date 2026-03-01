"use client";

import { useForm, Controller } from "react-hook-form";
import { Button } from "@heroui/button";
import { Input, Textarea } from "@heroui/input";
import { useRouter } from "next/navigation";
import { Category, CategoryType } from "@/types/models";
import {
  createCategory,
  updateCategory,
} from "@/actions/categories/categories";
import { Select, SelectItem } from "@heroui/select";
import { useTransition } from "react";

type FormValues = {
  name: string;
  type: CategoryType;
  description?: string;
};

interface CategoryFormProps {
  initialData?: Category;
  restaurantId: string;
  type: CategoryType;
}

export function CategoryForm({
  initialData,
  restaurantId,
  type,
}: CategoryFormProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const isEditMode = !!initialData;

  const { control, handleSubmit } = useForm<FormValues>({
    defaultValues: {
      name: initialData?.name ?? "",
      type: initialData?.type ?? type,
      description: initialData?.description ?? "",
    },
  });

  async function onSubmit(data: FormValues) {
    if (isPending) return;

    startTransition(async () => {
      try {
        const result = isEditMode
          ? await updateCategory(initialData._id, data, restaurantId)
          : await createCategory(data, restaurantId, type);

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
            placeholder="Inserisci il nome della categoria"
          />
        )}
        rules={{ required: "Il nome è obbligatorio" }}
      />
      <Controller
        control={control}
        name="type"
        rules={{ required: "La tipologia è obbligatoria." }}
        render={({ field, fieldState: { invalid, error } }) => (
          <Select
            {...field}
            isRequired
            errorMessage={error?.message}
            validationBehavior="aria"
            isInvalid={invalid}
            selectedKeys={field.value ? [field.value] : []}
            items={[
              { key: "dish", label: "Piatti" },
              { key: "drink", label: "Bevande" },
              { key: "extra", label: "Supplementi" },
              { key: "service", label: "Servizi" },
            ]}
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
            placeholder="Inserisci la descrizione della categoria"
            isInvalid={invalid}
            errorMessage={error?.message}
            classNames={{
              base: "w-full lg:w-96",
              inputWrapper: "rounded-xl border border-default",
            }}
          />
        )}
      />
      <Button
        type="submit"
        color="primary"
        className="w-full md:w-min self-end"
        isLoading={isPending}
        isDisabled={isPending}
      >
        {isEditMode ? "Modifica categoria" : "Crea categoria"}
      </Button>
    </form>
  );
}
