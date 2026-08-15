"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@heroui/button";
import { useState } from "react";
import { addToast } from "@heroui/react";
import { updatePassword } from "@/actions/auth";
import PasswordInput from "@/components/forms/PasswordInput";

// Schema di validazione
const updatePasswordSchema = z.object({
  oldPassword: z.string().min(1, "La vecchia password è obbligatoria"),
  newPassword: z
    .string()
    .min(6, "La nuova password deve contenere almeno 6 caratteri"),
});

type FormValues = z.infer<typeof updatePasswordSchema>;

interface UpdatePasswordFormProps {
  onClose: () => void;
}

export function UpdatePasswordForm({ onClose }: UpdatePasswordFormProps) {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<FormValues>({
    resolver: zodResolver(updatePasswordSchema),
    mode: "onChange",
  });

  async function onSubmit(data: FormValues) {
    setIsLoading(true);
    try {
      const result = await updatePassword(data.oldPassword, data.newPassword);

      if (!result.success) throw new Error(result.error);

      addToast({
        title: "Password cambiata con successo",
        color: "success",
      });

      reset();
      onClose();
    } catch (error: any) {
      addToast({
        title: "Errore",
        description: error.message || "Cambio password non riuscito",
        color: "danger",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <PasswordInput
        {...register("oldPassword")}
        isRequired
        label="Vecchia password"
        placeholder="Inserisci la vecchia password"
        isInvalid={!!errors.oldPassword}
        errorMessage={errors.oldPassword?.message}
      />
      <PasswordInput
        {...register("newPassword")}
        isRequired
        label="Nuova password"
        placeholder="Inserisci la nuova password"
        isInvalid={!!errors.newPassword}
        errorMessage={errors.newPassword?.message}
      />
      <Button
        type="submit"
        color="primary"
        className="w-full md:w-min self-end"
        isDisabled={!isValid || isLoading}
        isLoading={isLoading}
        radius="lg"
      >
        Modifica password
      </Button>
    </form>
  );
}
