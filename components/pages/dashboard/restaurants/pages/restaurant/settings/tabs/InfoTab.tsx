"use client";

import { Restaurant } from "@/types/models";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { Controller, useForm } from "react-hook-form";
import { updateRestaurant } from "@/actions/restaurants/restaurants";
import { addToast } from "@heroui/react";
import { useState } from "react";
import { NumberInput } from "@heroui/number-input";

type FormValues = {
  phone: string;
  wifiName: string;
  wifiPassword: string;
  coverCharge: number;
};

interface InfoTabProps {
  restaurant: Restaurant;
}

export default function InfoTab({ restaurant }: InfoTabProps) {
  const [isLoading, setIsLoading] = useState(false);

  const { control, handleSubmit } = useForm<FormValues>({
    defaultValues: {
      phone: restaurant.info?.phone ?? undefined,
      wifiName: restaurant.info?.wifi?.name ?? undefined,
      wifiPassword: restaurant.info?.wifi?.password ?? undefined,
      coverCharge: restaurant.info?.coverCharge ?? undefined,
    },
  });

  async function onSubmit(data: FormValues) {
    setIsLoading(true);

    try {
      const result = await updateRestaurant(restaurant._id, {
        ...restaurant,
        info: {
          phone: data.phone,
          coverCharge: data.coverCharge,
          wifi: {
            name: data.wifiName,
            password: data.wifiPassword,
          },
        },
      });

      if (!result.success) throw new Error(result.error);

      addToast({
        title: "Informazioni aggiornate con successo",
        color: "success",
        radius: "lg",
      });
    } catch (error) {
      console.error("Errore durante il salvataggio", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 bg-background p-4 rounded-xl border border-default"
    >
      <Controller
        control={control}
        name="phone"
        render={({ field }) => (
          <Input
            {...field}
            type="tel"
            label="Telefono"
            labelPlacement="outside-top"
            placeholder="Inserisci il numero di telefono"
            classNames={{
              base: "w-full lg:w-96",
              inputWrapper: "bg-content2 border border-default rounded-xl",
            }}
          />
        )}
      />
      <Controller
        control={control}
        name="coverCharge"
        render={({ field }) => (
          <NumberInput
            {...field}
            label="Coperto"
            labelPlacement="outside-top"
            placeholder="Inserisci il prezzo del coperto"
            step={0.5}
            minValue={0}
            startContent={
              <div className="pointer-events-none flex items-center">
                <span className="text-foreground text-small">€</span>
              </div>
            }
            classNames={{
              base: "w-full lg:w-96",
              inputWrapper: "bg-content2 border border-default rounded-xl",
            }}
          />
        )}
      />
      <div className="flex flex-col gap-2">
        <p className="text-sm">WiFi</p>
        <div className="flex flex-col">
          <Controller
            control={control}
            name="wifiName"
            render={({ field }) => (
              <Input
                {...field}
                placeholder="Inserisci il nome del WiFi"
                classNames={{
                  base: "w-full lg:w-96",
                  inputWrapper:
                    "bg-content2 border border-default rounded-none rounded-t-xl",
                }}
              />
            )}
          />
          <Controller
            control={control}
            name="wifiPassword"
            render={({ field }) => (
              <Input
                {...field}
                placeholder="Inserisci la password del WiFi"
                classNames={{
                  base: "w-full lg:w-96",
                  inputWrapper:
                    "bg-content2 border border-default rounded-none rounded-b-xl",
                }}
              />
            )}
          />
        </div>
      </div>
      <Button
        type="submit"
        color="primary"
        className="w-full md:w-min self-end"
        isLoading={isLoading}
        isDisabled={isLoading}
      >
        Salva informazioni
      </Button>
    </form>
  );
}
