"use client";

import { Input } from "@heroui/input";
import { Controller, useForm } from "react-hook-form";
import Link from "next/link";
import { Button } from "@heroui/button";
import { ArrowLeft, Eye, EyeClosed } from "lucide-react";
import { useState, useTransition } from "react";
import { signIn } from "@/actions/auth/auth";
import { addToast } from "@heroui/react";

type FormValues = {
  email: string;
  password: string;
};

export default function LoginForm() {
  const [isVisible, setIsVisible] = useState(false);
  const [isPending, startTransition] = useTransition();

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<FormValues>();

  const onSubmit = (data: FormValues) => {
    startTransition(async () => {
      try {
        const result = await signIn(data.email, data.password);

        if (!result.success) throw new Error(result.error);
      } catch (error: any) {
        if (error.message === "NEXT_REDIRECT") return;

        console.error(error);
        addToast({
          title: "Accesso non riuscito",
          description: error.message,
          color: "danger",
          radius: "lg",
        });
      }
    });
  };

  function toggleVisibility() {
    setIsVisible((prevState) => !prevState);
  }

  return (
    <>
      <Link href="/" className="text-sm flex items-center gap-1">
        <ArrowLeft className="size-4" /> Torna alla home
      </Link>
      <div className="flex flex-col my-4">
        <p className="font-bold text-2xl md:text-3xl">Accedi</p>
        <p className="text-sm">Accedi per gestire i tuoi menu</p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
        <Controller
          control={control}
          name="email"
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
              label="Email"
              type="email"
              isRequired
              isInvalid={invalid}
              errorMessage={error?.message}
              validationBehavior="aria"
              classNames={{
                inputWrapper: [
                  "bg-content2",
                  "border",
                  "border-default",
                  "rounded-t-xl rounded-b-none",
                ],
                base: ["w-full"],
              }}
              labelPlacement="inside"
              placeholder="Inserisci la email"
            />
          )}
          rules={{
            required: "L'email è obbligatoria",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Email non valida",
            },
          }}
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
              isRequired
              errorMessage={error?.message}
              isInvalid={invalid}
              validationBehavior="aria"
              classNames={{
                inputWrapper: [
                  "bg-content2",
                  "border",
                  "border-default",
                  "rounded-b-xl rounded-t-none",
                ],
                base: ["w-full"],
              }}
              labelPlacement="inside"
              placeholder="Inserisci la password"
              endContent={
                <button
                  type="button"
                  className="cursor-pointer"
                  onClick={toggleVisibility}
                >
                  {isVisible ? <Eye size={20} /> : <EyeClosed size={20} />}
                </button>
              }
            />
          )}
          rules={{ required: "La password è obbligatoria", minLength: 6 }}
        />
        <Button
          type="submit"
          color="primary"
          isDisabled={!isValid || isPending}
          className="w-full mt-4"
          isLoading={isPending}
        >
          Accedi
        </Button>
      </form>
      <p className="text-xs md:text-sm text-center mt-4">
        Non hai un account?{" "}
        <Link
          href="mailto:sousmenu@gmail.com"
          className="underline text-primary"
        >
          Contattaci
        </Link>
      </p>
    </>
  );
}
