"use client";

import { useForm, Controller } from "react-hook-form";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { ProductsSelector } from "./ProductsSelector";
import { Category, Menu, Product } from "@/types/models";
import { useRouter } from "next/navigation";
import { createMenu, updateMenu } from "@/actions/menus/menus";
import { useTransition } from "react";

type FormValues = {
  name: string;
  products: string[];
  categoryOrder: string[];
};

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

  const { control, handleSubmit, setValue, watch } = useForm<FormValues>({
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
      className="flex flex-col bg-background rounded-xl border border-default"
    >
      <div className="p-4 border-b border-default">
        <Controller
          control={control}
          name="name"
          render={({ field, fieldState: { invalid, error } }) => (
            <Input
              {...field}
              isRequired
              errorMessage={error?.message}
              isInvalid={invalid}
              label="Nome"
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
              placeholder="Inserisci il nome del menu"
            />
          )}
          rules={{ required: "Il nome è obbligatorio" }}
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
      <div className="p-4 flex justify-end">
        <Button
          type="submit"
          color="primary"
          className="w-full md:w-min self-end"
          isLoading={isPending}
          isDisabled={isPending}
        >
          {isEditMode ? "Modifica menu" : "Crea menu"}
        </Button>
      </div>
    </form>
  );
}
