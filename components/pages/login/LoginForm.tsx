"use client";

import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { Controller, useForm } from "react-hook-form";
import Link from "next/link";

type FormValues = {
  email: string;
  password: string;
};

export default function LoginForm() {
  const { control, handleSubmit } = useForm<FormValues>();

  const onSubmit = (data: FormValues) => {
    console.log(data);
  };

  return (
    <div className="mx-4 md:mx-0 flex-1 p-4 bg-content2 rounded-xl border border-default">
      <p className="font-bold text-xl md:text-3xl">Accedi</p>
      <p className="mb-4 text-sm">Accedi per gestire i tuoi menu</p>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <Controller
          control={control}
          name="email"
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
              label="Email"
              name={name}
              value={value}
              onBlur={onBlur}
              onChange={onChange}
              type="email"
              classNames={{
                inputWrapper: [
                  "bg-background",
                  "border",
                  "border-default",
                  "rounded-xl",
                ],
                base: ["w-full"],
              }}
              labelPlacement="outside-top"
              placeholder="Inserisci la email"
            />
          )}
          rules={{ required: "Il nome è obbligatorio" }}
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
              isRequired
              errorMessage={error?.message}
              validationBehavior="aria" // Let React Hook Form handle validation instead of the browser.
              isInvalid={invalid}
              label="Password"
              name={name}
              value={value}
              onBlur={onBlur}
              onChange={onChange}
              type="password"
              classNames={{
                inputWrapper: [
                  "bg-background",
                  "border",
                  "border-default",
                  "rounded-xl",
                ],
                base: ["w-full"],
              }}
              labelPlacement="outside-top"
              placeholder="Inserisci la password"
            />
          )}
          rules={{ required: "La password è obbligatoria" }}
        />
        <Button type="submit" color="primary" className="w-full">
          Accedi
        </Button>
        <p className="text-xs md:text-sm text-center">
          Non hai un account? <Link href="mailto" className="underline">Contattaci</Link>
        </p>
      </form>
    </div>
  );
}
