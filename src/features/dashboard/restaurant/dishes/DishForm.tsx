"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@heroui/button";
import { Select, SelectItem } from "@heroui/select";
import { Dish, Category } from "@/types/models";
import { useRouter } from "next/navigation";
import { createDish, updateDish } from "@/actions/dishes";
import { AllergensSelector } from "./AllergensSelector";
import { useTransition } from "react";
import Textarea from "@/components/forms/Textarea";
import z from "zod";
import { PricesField } from "@/components/forms/PricesField";
import Input from "@/components/forms/Input";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const DishSchema = z.object({
  name: z.string().min(1, "Il nome è obbligatorio"),
  category: z.string().min(1, "La categoria è obbligatoria"),
  description: z.string(),
  allergens: z.array(z.any()),
  prices: z
    .array(
      z.object({
        value: z.number({
          error: "Inserisci un numero valido",
        }),
        label: z.string(),
      }),
    )
    .min(1, "Inserisci almeno un prezzo")
    .superRefine((prices, ctx) => {
      if (prices.length > 1) {
        prices.forEach((price, index) => {
          if (!price.label || price.label.trim() === "") {
            ctx.addIssue({
              code: "custom",
              message: "La nota è obbligatoria quando ci sono più prezzi",
              path: [index, "label"],
            });
          }
        });
      }
    }),
});

export type FormValues = z.infer<typeof DishSchema>;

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

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(DishSchema),
    defaultValues: {
      name: initialData?.name ?? "",
      category: initialData?.category ?? "",
      description: initialData?.description ?? "",
      prices: initialData?.prices ?? [{ label: "", value: 0 }],
      allergens: initialData?.allergens ?? [],
    },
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
      className="flex flex-col gap-4 bg-background p-4 rounded-2xl border border-default"
    >
      <Input
        {...register("name")}
        label="Nome"
        placeholder="Inserisci il nome del piatto"
        isRequired
        isInvalid={!!errors.name}
        errorMessage={errors.name?.message}
      />
      <Controller
        control={control}
        name="category"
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
        placeholder="Inserisci la descrizione del piatto"
        isInvalid={!!errors.description}
        errorMessage={errors.description?.message}
      />
      <PricesField control={control} errors={errors} />
      <Controller
        name="allergens"
        control={control}
        render={({ field }) => (
          <AllergensSelector value={field.value} onChange={field.onChange} />
        )}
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
          {isEditMode ? "Modifica piatto" : "Crea piatto"}
        </Button>
      </div>
    </form>
  );
}
