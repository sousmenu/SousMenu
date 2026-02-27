"use client";

import { useForm, Controller } from "react-hook-form";
import { Button } from "@heroui/button";
import { Input, Textarea } from "@heroui/input";
import { useState } from "react";
import { createRestaurant } from "@/actions/restaurants/restaurants";

type FormValues = {
  name: string;
  address: string;
  description: string;
};

interface CreateRestaurantFormProps {
  onClose: () => void;
}

export function CreateRestaurantForm({ onClose }: CreateRestaurantFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { control, handleSubmit } = useForm<FormValues>({
    defaultValues: {
      name: "",
      address: "",
      description: "",
    },
  });

  async function onSubmit(data: FormValues) {
    setIsLoading(true);
    try {
      const result = await createRestaurant(data);
      if (result.success) {
        onClose();
      }
    } catch (error) {
      console.error("Errore durante il salvataggio", error);
    } finally {
      setIsLoading(true);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Controller
        control={control}
        name="name"
        rules={{ required: "Il nome è obbligatorio" }}
        render={({ field, fieldState: { invalid, error } }) => (
          <Input
            {...field}
            isRequired
            errorMessage={error?.message}
            validationBehavior="aria"
            isInvalid={invalid}
            label="Nome"
            labelPlacement="outside-top"
            placeholder="Inserisci il nome del ristorante"
            classNames={{
              inputWrapper: [
                "bg-content2",
                "border",
                "border-default",
                "rounded-xl",
              ],
              base: ["w-full"],
            }}
          />
        )}
      />
      <Controller
        control={control}
        name="address"
        rules={{ required: "L'indirizzo è obbligatorio" }}
        render={({ field, fieldState: { invalid, error } }) => (
          <Input
            {...field}
            isRequired
            errorMessage={error?.message}
            validationBehavior="aria"
            isInvalid={invalid}
            label="Indirizzo"
            labelPlacement="outside-top"
            placeholder="Inserisci l'indirizzo del ristorante"
            classNames={{
              inputWrapper: [
                "bg-content2",
                "border",
                "border-default",
                "rounded-xl",
              ],
              base: ["w-full"],
            }}
          />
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
            placeholder="Inserisci la descrizione del ristorante"
            isInvalid={invalid}
            errorMessage={error?.message}
            minRows={5}
            classNames={{
              base: "w-full",
              inputWrapper: "rounded-xl border border-default",
            }}
          />
        )}
      />
      <Button
        type="submit"
        color="primary"
        className="w-full md:w-min self-end"
        disabled={isLoading}
        isLoading={isLoading}
      >
        Crea ristorante
      </Button>
    </form>
  );
}
