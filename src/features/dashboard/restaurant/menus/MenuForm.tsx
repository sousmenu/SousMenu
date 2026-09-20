"use client";

import { useForm, Controller } from "react-hook-form";
import { Button } from "@heroui/button";
import { Category, Menu, Product } from "@/types/models";
import { useRouter } from "next/navigation";
import { createMenu, updateMenu } from "@/actions/menus";
import { useTransition } from "react";
import { ProductsSelector } from "./ProductsSelector";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "@/components/forms/Input";

export const MenuSchema = z.object({
  name: z.string().min(1, "Il nome è obbligatorio"),
  products: z.array(z.string()),
  categoryOrder: z.array(z.string()),
});

export type FormValues = z.infer<typeof MenuSchema>;

interface MenuFormProps {
  categories: Category[];
  products: Product[];
  initialData?: Menu;
  restaurantId: string;
}

export function MenuForm({
  categories,
  products,
  initialData,
  restaurantId,
}: MenuFormProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const isEditMode = !!initialData;

  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(MenuSchema),
    defaultValues: {
      name: initialData?.name ?? "",
      products: initialData?.products ?? [],
      categoryOrder: getInitialCategoryOrder(),
    },
  });

  const currentCategoryOrder = watch("categoryOrder");
  // If the user create new categories we need to display them
  function getInitialCategoryOrder() {
    const allCategoryIds = categories.map((c) => c._id.toString());
    const savedOrder = (initialData?.categoryOrder || []).map((id) =>
      id.toString(),
    );

    const mergedOrder = Array.from(new Set([...savedOrder, ...allCategoryIds]));
    return mergedOrder.filter((id) => allCategoryIds.includes(id));
  }

  async function onSubmit(data: FormValues) {
    if (isPending) return;

    startTransition(async () => {
      try {
        const result = isEditMode
          ? await updateMenu(
              initialData._id,
              { ...data, status: initialData.status },
              restaurantId,
            )
          : await createMenu(data, restaurantId);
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
      className="flex flex-col bg-background rounded-2xl border border-default"
    >
      <div className="p-4 border-b border-default">
        <Input
          {...register("name")}
          label="Nome"
          placeholder="Inserisci il nome del menu"
          isRequired
          isInvalid={!!errors.name}
          errorMessage={errors.name?.message}
        />
      </div>
      <Controller
        name="products"
        control={control}
        render={({ field }) => (
          <ProductsSelector
            products={products}
            categories={categories}
            value={field.value}
            onChange={field.onChange}
            categoryOrder={currentCategoryOrder}
            onCategoryOrderChange={(newOrder) =>
              setValue("categoryOrder", newOrder, { shouldDirty: true })
            }
          />
        )}
      />
      <div className="p-4 flex gap-2 items-center justify-end">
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
          {isEditMode ? "Modifica menu" : "Crea menu"}
        </Button>
      </div>
    </form>
  );
}
