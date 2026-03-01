"use client";

import { Input } from "@heroui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { Button } from "@heroui/button";
import { ArrowLeft } from "lucide-react";
import { useState, useTransition } from "react";
import { addToast } from "@heroui/react";
import { signUp } from "@/features/auth/actions";
import PasswordVisibilityToggle from "@/components/UI/PasswordVisibilityToggle";

const registerSchema = z.object({
  name: z.string().min(1, "Il nome è obbligatorio"),
  email: z.string().min(1, "L'email è obbligatoria").email("Email non valida"),
  password: z.string().min(6, "La password deve contenere almeno 6 caratteri"),
});

type FormValues = z.infer<typeof registerSchema>;

export default function RegisterForm() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { isValid, errors },
  } = useForm<FormValues>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
  });
  const firstError =
    errors.name?.message || errors.email?.message || errors.password?.message;

  function onSubmit(data: FormValues) {
    startTransition(async () => {
      const result = await signUp(data.name, data.email, data.password);

      if (result?.success === false) {
        addToast({
          title: "Registrazione non riuscita",
          description: result.error,
          color: "danger",
        });
      }
    });
  }

  return (
    <div className="flex-1 flex flex-col justify-center px-4 md:px-16 border-l border-default">
      <Link
        href="/"
        className="text-sm flex items-center gap-2 hover:opacity-70 transition-opacity"
      >
        <ArrowLeft className="size-4" /> Torna alla home
      </Link>
      <div className="flex flex-col my-4">
        <h1 className="font-bold text-2xl md:text-3xl">Crea un account</h1>
        <p className="text-sm text-default-600">
          Registrati per iniziare a gestire i tuoi menu
        </p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-0">
        <div className="flex flex-col w-full">
          <Input
            {...register("name")}
            label="Nome"
            isRequired
            placeholder="Inserisci il nome"
            isInvalid={!!errors.name}
            errorMessage={null}
            classNames={{
              ...inputClasses,
              inputWrapper: `${inputClasses.inputWrapper} rounded-t-xl rounded-b-none`,
            }}
          />
          <Input
            {...register("email")}
            label="Email"
            type="email"
            isRequired
            placeholder="Inserisci la email"
            isInvalid={!!errors.email}
            errorMessage={null}
            classNames={{
              ...inputClasses,
              inputWrapper: `${inputClasses.inputWrapper} rounded-none border-t-0`,
            }}
          />
          <Input
            {...register("password")}
            label="Password"
            type={isPasswordVisible ? "text" : "password"}
            isRequired
            placeholder="Inserisci la password"
            isInvalid={!!errors.password}
            errorMessage={null}
            classNames={{
              ...inputClasses,
              inputWrapper: `${inputClasses.inputWrapper} rounded-b-xl rounded-t-none border-t-0`,
            }}
            endContent={
              <PasswordVisibilityToggle
                isVisible={isPasswordVisible}
                handleToggle={() => setIsPasswordVisible((prev) => !prev)}
              />
            }
          />
        </div>
        {firstError && (
          <p className="text-danger text-tiny mt-1">{firstError}</p>
        )}
        <Button
          type="submit"
          color="primary"
          isDisabled={!isValid || isPending}
          isLoading={isPending}
          className="w-full mt-4"
        >
          Registrati
        </Button>
      </form>
    </div>
  );
}

const inputClasses = {
  base: "w-full",
  inputWrapper: "bg-content2 border border-default",
};
