"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@heroui/button";
import { useTransition } from "react";
import { addToast } from "@heroui/react";
import { signUp } from "@/actions/auth";
import Input from "@/components/UI/Input";
import PasswordInput from "@/components/UI/PasswordInput";

const registerSchema = z.object({
  name: z.string().min(1, "Il nome è obbligatorio"),
  email: z.email("Email non valida").min(1, "L'email è obbligatoria"),
  password: z.string().min(6, "La password deve contenere almeno 6 caratteri"),
});

type FormValues = z.infer<typeof registerSchema>;

export default function RegisterForm() {
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(registerSchema),
  });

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
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
      <Input
        {...register("name")}
        label="Nome"
        isRequired
        placeholder="Inserisci il nome"
        isInvalid={!!errors.name}
        errorMessage={errors.name?.message}
      />
      <Input
        {...register("email")}
        label="Email"
        type="email"
        isRequired
        placeholder="Inserisci la email"
        isInvalid={!!errors.email}
        errorMessage={errors.email?.message}
      />
      <PasswordInput
        {...register("password")}
        label="Password"
        isRequired
        placeholder="Inserisci la password"
        errorMessage={errors.password?.message}
        isInvalid={!!errors.password}
      />
      <Button
        type="submit"
        color="primary"
        isDisabled={isPending}
        isLoading={isPending}
        className="w-full mt-2"
      >
        Registrati
      </Button>
    </form>
  );
}
