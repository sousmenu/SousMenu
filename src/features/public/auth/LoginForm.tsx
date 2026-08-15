"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@heroui/button";
import { useTransition } from "react";
import { addToast } from "@heroui/react";
import { signIn } from "@/actions/auth";
import Input from "@/components/forms/Input";
import PasswordInput from "@/components/forms/PasswordInput";

const loginSchema = z.object({
  email: z.email("Email non valida").min(1, "L'email è obbligatoria"),
  password: z.string().min(6, "La password deve contenere almeno 6 caratteri"),
});

type FormValues = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(loginSchema),
  });

  function onSubmit(data: FormValues) {
    startTransition(async () => {
      const result = await signIn(data.email, data.password);

      if (result?.success === false) {
        addToast({
          title: "Accesso non riuscito",
          description: result.error,
          color: "danger",
        });
      }
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
      <Input
        {...register("email")}
        label="Email"
        type="email"
        isRequired
        placeholder="Inserisci la email"
        errorMessage={errors.email?.message}
        isInvalid={!!errors.email}
        classNames={{
          base: "w-full",
          inputWrapper: "bg-content2 border border-default rounded-2xl",
        }}
      />
      <PasswordInput
        {...register("password")}
        label="Password"
        isRequired
        placeholder="Inserisci la password"
        errorMessage={errors.password?.message}
        isInvalid={!!errors.password}
        classNames={{
          base: "w-full",
          inputWrapper: "bg-content2 border border-default rounded-2xl",
        }}
      />
      <Button
        type="submit"
        color="primary"
        isDisabled={isPending}
        isLoading={isPending}
        className="w-full mt-2"
        radius="lg"
      >
        Accedi
      </Button>
    </form>
  );
}
