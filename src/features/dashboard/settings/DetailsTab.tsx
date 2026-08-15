import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/button";
import { Controller, useForm } from "react-hook-form";
import { updateRestaurant } from "@/actions/restaurants";
import { Select, SelectItem } from "@heroui/select";
import { useState } from "react";
import { addToast } from "@heroui/toast";
import { Restaurant } from "@/types/models";

type FormValues = {
  name: string;
  address: string;
  countryCode: string;
  number: string;
  description: string;
};

interface DetailsTabProps {
  restaurant: Restaurant;
}

export default function DetailsTab({ restaurant }: DetailsTabProps) {
  const [isLoading, setIsLoading] = useState(false);
  const {
    control,
    handleSubmit,
    getValues,
    trigger,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      name: restaurant.name,
      address: restaurant.address,
      countryCode: restaurant.phoneNumber?.countryCode ?? "",
      number: restaurant.phoneNumber?.number ?? "",
      description: restaurant.description,
    },
  });

  async function onSubmit(data: FormValues) {
    setIsLoading(true);
    try {
      const result = await updateRestaurant(restaurant._id, {
        ...restaurant,
        ...data,
        phoneNumber: {
          countryCode: data.countryCode,
          number: data.number,
        },
      });

      if (!result.success) throw new Error(result.error);
      addToast({
        title: "Dettagli aggiornati con successo",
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
      className="flex flex-col gap-4 bg-background p-4 rounded-2xl border border-default"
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
                "rounded-2xl",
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
                "rounded-2xl",
              ],
              base: ["w-full", "lg:w-96"],
            }}
            labelPlacement="outside-top"
            placeholder="Inserisci l'indirizzo del ristorante"
          />
        )}
        rules={{ required: "L'indirizzo è obbligatorio" }}
      />
      <div className="flex flex-col w-full lg:w-96">
        <div className="flex gap-2">
          <Controller
            control={control}
            name="countryCode"
            render={({ field, fieldState: { invalid } }) => (
              <Select
                {...field}
                label="Prefisso"
                labelPlacement="outside-top"
                placeholder="+"
                isInvalid={invalid || (!!errors.number && !!field.value)}
                selectedKeys={field.value ? new Set([field.value]) : new Set()}
                onSelectionChange={(keys) => {
                  const value = Array.from(keys)[0] as string;
                  field.onChange(value);
                  trigger("number");
                }}
                classNames={{
                  trigger: "bg-content2 border border-default rounded-2xl",
                }}
                className="w-28"
              >
                <SelectItem key="+39">+39</SelectItem>
                <SelectItem key="+33">+33</SelectItem>
                <SelectItem key="+49">+49</SelectItem>
                <SelectItem key="+34">+34</SelectItem>
                <SelectItem key="+44">+44</SelectItem>
              </Select>
            )}
            rules={{
              validate: (value) => {
                const number = getValues("number");

                if (!value && !number) return true;
                if (number && !value) return "Inserisci il prefisso";

                return true;
              },
            }}
          />

          <Controller
            control={control}
            name="number"
            render={({
              field: { name, value, onChange, onBlur, ref },
              fieldState: { invalid },
            }) => (
              <Input
                ref={ref}
                validationBehavior="aria"
                isInvalid={invalid}
                label="Numero"
                name={name}
                value={value || ""}
                onBlur={onBlur}
                onChange={(e) => {
                  onChange(e);
                  trigger("countryCode");
                }}
                classNames={{
                  inputWrapper: "bg-content2 border border-default rounded-2xl",
                  base: "w-full",
                }}
                labelPlacement="outside-top"
                placeholder="Inserisci il numero del ristorante"
              />
            )}
            rules={{
              validate: (value) => {
                const countryCode = getValues("countryCode");

                if (!value && !countryCode) return true;
                if (!value && countryCode) return "Inserisci il numero";
                if (value && !countryCode) return "Inserisci il prefisso";
                if (value) {
                  if (!/^[0-9]+$/.test(value)) return "Solo cifre concesse";
                  if (value.length < 6) return "Troppo corto";
                  if (value.length > 15) return "Troppo lungo";
                }

                return true;
              },
            }}
          />
        </div>
        {(errors.number?.message || errors.countryCode?.message) && (
          <p className="text-danger text-sm mt-1">
            {errors.number?.message || errors.countryCode?.message}
          </p>
        )}
      </div>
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
              inputWrapper: "rounded-2xl border border-default",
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
        radius="lg"
      >
        Salva
      </Button>
    </form>
  );
}
