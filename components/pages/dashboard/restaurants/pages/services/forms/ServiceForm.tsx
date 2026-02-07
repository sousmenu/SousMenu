"use client";

import { useForm, Controller } from "react-hook-form";
import { Button } from "@heroui/button";
import { Input, Textarea } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { NumberInput } from "@heroui/number-input";
import { Switch } from "@heroui/switch";
import { useRouter } from "next/navigation";
import { Check, X } from "lucide-react";
import { createService, updateService } from "@/actions/products/services";
import { Service } from "@/types/models";

type FormValues = {
  name: string;
  description?: string;
  price: number;
  status: boolean;
};

interface ServiceFormProps {
  initialData?: Service;
  restaurantId: string;
}

export function ServiceForm({ initialData, restaurantId }: ServiceFormProps) {
  const router = useRouter();
  const isEditMode = !!initialData;

  const { control, handleSubmit } = useForm<FormValues>({
    defaultValues: {
      name: initialData?.name ?? "",
      description: initialData?.description ?? "",
      price: initialData?.price ?? 0,
      status: initialData?.status ?? true,
    },
  });

  async function onSubmit(data: FormValues) {
    try {
      const result = isEditMode
        ? await updateService(initialData._id, data, restaurantId)
        : await createService(data, restaurantId);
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
            placeholder="Inserisci il nome del servizio"
          />
        )}
        rules={{ required: "Il nome è obbligatorio" }}
      />
      <Controller
        control={control}
        name="description"
        render={({ field, fieldState: { invalid, error } }) => (
          <Textarea
            {...field}
            label="Descrizione"
            labelPlacement="outside"
            placeholder="Inserisci la descrizione"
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
                  Il servizio sarà utilizzabile nel menu
                </p>
              </div>
            </Switch>
          )}
        />
      </div>
      <Controller
        control={control}
        name="price"
        render={({
          field: { name, value, onChange, onBlur, ref },
          fieldState: { invalid, error },
        }) => (
          <NumberInput
            ref={ref}
            isRequired
            minValue={0}
            errorMessage={error?.message}
            validationBehavior="aria" // Let React Hook Form handle validation instead of the browser.
            isInvalid={invalid}
            label="Prezzo"
            name={name}
            value={value}
            onBlur={onBlur}
            onChange={onChange}
            startContent={
              <div className="pointer-events-none flex items-center">
                <span className="text-foreground text-small">€</span>
              </div>
            }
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
            placeholder="Inserisci il prezzo del servizio"
          />
        )}
        rules={{ required: "Il prezzo è obbligatorio" }}
      />
      <Button
        type="submit"
        color="primary"
        className="w-full md:w-min self-end"
      >
        {isEditMode ? "Modifica servizio" : "Crea servizio"}
      </Button>
    </form>
  );
}
