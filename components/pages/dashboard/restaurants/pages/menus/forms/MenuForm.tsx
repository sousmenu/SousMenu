"use client";

import { useForm, Controller } from "react-hook-form";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { ProductsSelector } from "./ProductsSelector";
import { Category, Menu, Product } from "@/types/models";
import { useRouter } from "next/navigation";
import { createMenu, updateMenu } from "@/actions/menus/menus";
import { Switch } from "@heroui/switch";
import { Check, X } from "lucide-react";

type FormValues = {
  name: string;
  status: boolean;
  products: string[];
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
  const router = useRouter();
  const isEditMode = !!initialData;

  const { control, handleSubmit } = useForm<FormValues>({
    defaultValues: {
      name: initialData?.name ?? "",
      status: initialData?.status ?? true,
      products: initialData?.products,
    },
  });

  async function onSubmit(data: FormValues) {
    try {
      const result = isEditMode
        ? await updateMenu(initialData._id, data, restaurantId)
        : await createMenu(data, restaurantId);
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
            placeholder="Inserisci il nome del menu"
          />
        )}
        rules={{ required: "Il nome è obbligatorio" }}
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
                  Il menu sarà visualizzato ai clienti
                </p>
              </div>
            </Switch>
          )}
        />
      </div>
      <Controller
        name="products"
        control={control}
        defaultValue={[]}
        render={({ field }) => (
          <ProductsSelector
            products={products}
            categories={categories}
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
        {isEditMode ? "Modifica menu" : "Crea menu"}
      </Button>
    </form>
  );
}
