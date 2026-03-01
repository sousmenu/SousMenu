import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { Controller, useForm } from "react-hook-form";
import { updateRestaurant } from "@/features/restaurants/actions";
import { useState } from "react";
import { addToast } from "@heroui/toast";
import { Eye, EyeClosed } from "lucide-react";
import { Restaurant } from "@/features/restaurants/types";

type FormValues = {
  name: string;
  password: string;
};

interface WifiTabProps {
  restaurant: Restaurant;
}

export default function WifiTab({ restaurant }: WifiTabProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const { control, handleSubmit } = useForm<FormValues>({
    defaultValues: {
      name: restaurant.wifi?.name || "",
      password: restaurant.wifi?.password || "",
    },
  });

  async function onSubmit(data: FormValues) {
    setIsLoading(true);
    try {
      const result = await updateRestaurant(restaurant._id, {
        ...restaurant,
        wifi: {
          name: data.name,
          password: data.password,
        },
      });

      if (!result.success) throw new Error(result.error);
      addToast({
        title: "Impostazioni aggiornate",
        description:
          "Le informazioni sul WiFi sono state aggiornate con successo",
        color: "success",
        radius: "lg",
      });
    } catch (error: any) {
      console.error("Errore durante il salvataggio", error);
      addToast({
        title: "Errore durante il salvataggio",
        description: error.message || "Riprova più tardi",
        color: "danger",
      });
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
            errorMessage={error?.message}
            validationBehavior="aria" // Let React Hook Form handle validation instead of the browser.
            isInvalid={invalid}
            label="Nome della rete"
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
            placeholder="Inserisci il nome della rete"
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({
          field: { name, value, onChange, onBlur, ref },
          fieldState: { invalid, error },
        }) => (
          <Input
            ref={ref}
            name={name}
            value={value}
            onBlur={onBlur}
            onChange={onChange}
            label="Password"
            type={isVisible ? "text" : "password"}
            errorMessage={error?.message}
            isInvalid={invalid}
            validationBehavior="aria"
            classNames={{
              inputWrapper: "bg-content2 border border-default rounded-xl",
              base: "w-full lg:w-96",
            }}
            labelPlacement="outside-top"
            placeholder="Inserisci la password della rete"
            endContent={
              <button
                type="button"
                className="cursor-pointer"
                onClick={() => setIsVisible((prevState) => !prevState)}
              >
                {isVisible ? <Eye size={20} /> : <EyeClosed size={20} />}
              </button>
            }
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
