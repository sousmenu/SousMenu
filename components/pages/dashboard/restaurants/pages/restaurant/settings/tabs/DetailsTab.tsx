import { Restaurant } from "@/types/models";
import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/button";
import { Controller, useForm } from "react-hook-form";
import { updateRestaurant } from "@/actions/restaurants/restaurants";
import { addToast } from "@heroui/react";
import { useState } from "react";

type FormValues = {
  name: string;
  address: string;
  description: string;
};

interface DetailsTabProps {
  restaurant: Restaurant;
}

export default function DetailsTab({ restaurant }: DetailsTabProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { control, handleSubmit } = useForm<FormValues>({
    defaultValues: {
      name: restaurant.name,
      address: restaurant.address,
      description: restaurant.description,
    },
  });

  async function onSubmit(data: FormValues) {
    setIsLoading(true);
    try {
      const result = await updateRestaurant(restaurant._id, data);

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
            placeholder="Inserisci il nome del ristorante"
          />
        )}
        rules={{ required: "Il nome è obbligatorio" }}
      />
      <Controller
        control={control}
        name="address"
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
            label="Indirizzo"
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
            placeholder="Inserisci l'indirizzo del ristorante"
          />
        )}
        rules={{ required: "L'indirizzo è obbligatorio" }}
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
              base: "w-full lg:w-96",
              inputWrapper: "rounded-xl border border-default",
            }}
          />
        )}
      />
      <Button
        type="submit"
        color="primary"
        className="w-full md:w-min self-end"
        isLoading={isLoading}
        isDisabled={isLoading}
      >
        Salva
      </Button>
    </form>
  );
}
