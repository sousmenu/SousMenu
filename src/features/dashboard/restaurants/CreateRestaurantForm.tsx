"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@heroui/button";
import { useTransition } from "react";
import { createRestaurant } from "@/actions/restaurants";
import Input from "@/components/forms/Input";

const createRestaurantSchema = z.object({
  name: z.string().min(1, "Il nome è obbligatorio"),
  address: z.string().min(1, "L'indirizzo è obbligatorio"),
});

type FormValues = z.infer<typeof createRestaurantSchema>;

interface CreateRestaurantFormProps {
  onSuccess: () => void;
}

export function CreateRestaurantForm({ onSuccess }: CreateRestaurantFormProps) {
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(createRestaurantSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      address: "",
    },
  });

  function onSubmit(data: FormValues) {
    startTransition(async () => {
      try {
        const result = await createRestaurant(data);

        if (result?.success) {
          onSuccess();
        }
      } catch (error) {
        console.error("Errore durante il salvataggio", error);
      }
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Input
        {...register("name")}
        label="Nome"
        placeholder="Inserisci il nome del ristorante"
        isRequired
        isInvalid={!!errors.name}
        errorMessage={errors.name?.message}
        classNames={{
          base: "w-full",
          inputWrapper: "bg-content2 border border-default rounded-2xl",
        }}
      />
      <Input
        {...register("address")}
        label="Indirizzo"
        placeholder="Inserisci l'indirizzo del ristorante"
        isRequired
        isInvalid={!!errors.address}
        errorMessage={errors.address?.message}
        classNames={{
          base: "w-full",
          inputWrapper: "bg-content2 border border-default rounded-2xl",
        }}
      />
      <Button
        type="submit"
        color="primary"
        className="w-full"
        isDisabled={isPending}
        isLoading={isPending}
        radius="lg"
      >
        Crea ristorante
      </Button>
    </form>
  );
}
