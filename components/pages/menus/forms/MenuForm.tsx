"use client";

import { useForm, Controller } from "react-hook-form";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { DishesSelector } from "./DishesSelector";
import { Dish, DishCategory, Menu } from "@/utils/types";
import { useRouter } from "next/navigation";
import { createMenu, updateMenu } from "@/actions/menus";

type FormValues = {
  name: string;
  status: boolean;
  dishes: string[];
};

interface MenuFormProps {
  dishCategories: DishCategory[];
  dishes: Dish[];
  initialData?: Menu;
}

export function MenuForm({
  dishCategories,
  dishes,
  initialData,
}: MenuFormProps) {
  const router = useRouter();
  const isEditMode = !!initialData;

  const { control, handleSubmit } = useForm<FormValues>({
    defaultValues: {
      name: initialData?.name ?? "",
      status: initialData?.status ?? true,
      dishes: initialData?.dishes,
    },
  });

  async function onSubmit(data: FormValues) {
    try {
      const result = isEditMode
        ? await updateMenu(initialData._id, data)
        : await createMenu(data);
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
              base: ["w-full", "lg:w-80"],
            }}
            labelPlacement="outside-top"
            placeholder="Inserisci il nome del menu"
          />
        )}
        rules={{ required: "Il nome è obbligatorio" }}
      />
      <Controller
        name="dishes"
        control={control}
        defaultValue={[]}
        render={({ field }) => (
          <DishesSelector
            dishes={dishes}
            dishCategories={dishCategories}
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
        Crea menu
      </Button>
    </form>
  );
}
