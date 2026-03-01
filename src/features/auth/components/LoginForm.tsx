"use client";

import { Input } from "@heroui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { Button } from "@heroui/button";
import { ArrowLeft, Eye, EyeClosed } from "lucide-react";
import { useState, useTransition } from "react";
import { addToast } from "@heroui/react";
import { signIn } from "@/features/auth/actions";
import PasswordVisibilityToggle from "@/components/UI/PasswordVisibilityToggle";

const loginSchema = z.object({
  email: z.email("Email non valida").min(1, "L'email è obbligatoria"),
  password: z.string().min(6, "La password deve contenere almeno 6 caratteri"),
});

type FormValues = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { isValid },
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
    <div className="flex-1 flex flex-col justify-center px-4 md:px-16 border-l border-default">
      <Link
        href="/"
        className="text-sm flex items-center gap-1 hover:opacity-70 transition-opacity"
      >
        <ArrowLeft className="size-4" /> Torna alla home
      </Link>
      <div className="flex flex-col my-4">
        <h1 className="font-bold text-2xl md:text-3xl">Accedi</h1>
        <p className="text-sm text-default-600">
          Accedi per gestire i tuoi menu
        </p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-0">
        <Input
          {...register("email")}
          label="Email"
          type="email"
          isRequired
          placeholder="Inserisci la email"
          classNames={{
            ...inputClasses,
            inputWrapper: `${inputClasses.inputWrapper} rounded-t-xl rounded-b-none`,
          }}
        />
        <Input
          {...register("password")}
          label="Password"
          type={isPasswordVisible ? "text" : "password"}
          isRequired
          placeholder="Inserisci la password"
          classNames={{
            ...inputClasses,
            inputWrapper: `${inputClasses.inputWrapper} rounded-b-xl rounded-t-none border-t-0`,
          }}
          endContent={
            <PasswordVisibilityToggle
              isVisible={isPasswordVisible}
              handleToggle={() =>
                setIsPasswordVisible((prevState) => !prevState)
              }
            />
          }
        />
        <Button
          type="submit"
          color="primary"
          isDisabled={!isValid || isPending}
          isLoading={isPending}
          className="w-full mt-6"
        >
          Accedi
        </Button>
      </form>
      <p className="text-xs md:text-sm text-center mt-4">
        Non hai un account?{" "}
        <Link
          href="mailto:sousmenu@gmail.com"
          className="underline text-primary hover:opacity-80"
        >
          Contattaci
        </Link>
      </p>
    </div>
  );
}

const inputClasses = {
  base: "w-full",
  inputWrapper: "bg-content2 border border-default",
};
