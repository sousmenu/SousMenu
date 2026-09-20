"use client";

import { useForm, Controller } from "react-hook-form";
import { Button } from "@heroui/button";
import { useRouter } from "next/navigation";
import { Category, CategoryType } from "@/types/models";
import { createCategory, updateCategory } from "@/actions/categories";
import { Select, SelectItem } from "@heroui/select";
import { useTransition } from "react";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "@/components/forms/Input";
import Textarea from "@/components/forms/Textarea";

export const CategorySchema = z.object({
  name: z.string().min(1, "Il nome è obbligatorio"),
  type: z.enum(["dish", "drink", "extra", "service"] as const, {
    message: "Seleziona una tipologia",
  }),
  description: z.string(),
});

export type FormValues = z.infer<typeof CategorySchema>;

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

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(CategorySchema),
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
      className="flex flex-col gap-4 bg-background p-4 rounded-2xl border border-default"
    >
      <Input
        {...register("name")}
        label="Nome"
        placeholder="Inserisci il nome della categoria"
        isRequired
        isInvalid={!!errors.name}
        errorMessage={errors.name?.message}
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
              trigger: ["border", "border-default", "rounded-2xl"],
            }}
          >
            {(category) => (
              <SelectItem key={category.key}>{category.label}</SelectItem>
            )}
          </Select>
        )}
      />
      <Textarea
        {...register("description")}
        label="Descrizione"
        placeholder="Inserisci la descrizione della categoria"
        isInvalid={!!errors.description}
        errorMessage={errors.description?.message}
      />
      <div className="flex gap-2 items-center justify-end">
        <Button
          onPress={() => router.back()}
          color="default"
          radius="lg"
          variant="ghost"
          className="justify-start text-foreground/80"
        >
          Annulla
        </Button>
        <Button
          type="submit"
          color="primary"
          isLoading={isPending}
          isDisabled={isPending}
          radius="lg"
        >
          {isEditMode ? "Modifica categoria" : "Crea categoria"}
        </Button>
      </div>
    </form>
  );
}
