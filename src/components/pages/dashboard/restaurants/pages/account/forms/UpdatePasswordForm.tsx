"use client";

import { useForm, Controller } from "react-hook-form";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { useState } from "react";
import { Eye, EyeClosed } from "lucide-react";
import { addToast } from "@heroui/react";
import { updatePassword } from "@/features/auth/actions";

type FormValues = {
  oldPassword: string;
  newPassword: string;
};

interface UpdatePasswordFormProps {
  onClose: () => void;
}

export function UpdatePasswordForm({ onClose }: UpdatePasswordFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isOldPasswordVisible, setIsOldPasswordVisible] = useState(false);
  const [isNewPasswordVisible, setIsNewPasswordVisible] = useState(false);
  const { control, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      oldPassword: "",
      newPassword: "",
    },
  });

  async function onSubmit(data: FormValues) {
    setIsLoading(true);
    try {
      const result = await updatePassword(data.oldPassword, data.newPassword);

      if (!result.success) throw new Error(result.error);
      onClose();
      reset();
      addToast({
        title: "Password cambiata con successo",
        color: "success",
        radius: "lg",
      });
    } catch (error: any) {
      console.error(error);
      addToast({
        title: "Cambio password non riuscito",
        description: error.message,
        color: "danger",
        radius: "lg",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Controller
        control={control}
        name="oldPassword"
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
            label="Vecchia password"
            type={isOldPasswordVisible ? "text" : "password"}
            isRequired
            errorMessage={error?.message}
            isInvalid={invalid}
            validationBehavior="aria"
            classNames={{
              inputWrapper: ["bg-content2", "border", "border-default"],
              base: ["w-full"],
            }}
            labelPlacement="inside"
            placeholder="Inserisci la vecchia password"
            endContent={
              <button
                type="button"
                className="cursor-pointer"
                onClick={() =>
                  setIsOldPasswordVisible((prevState) => !prevState)
                }
              >
                {isOldPasswordVisible ? (
                  <Eye size={20} />
                ) : (
                  <EyeClosed size={20} />
                )}
              </button>
            }
          />
        )}
        rules={{ required: "La vecchia password è obbligatoria" }}
      />
      <Controller
        control={control}
        name="newPassword"
        render={({
          field: { name, value, onChange, onBlur, ref },
          fieldState: { invalid, error },
        }) => (
          <>
            <Input
              ref={ref}
              name={name}
              value={value}
              onBlur={onBlur}
              onChange={onChange}
              label="Nuova password"
              type={isNewPasswordVisible ? "text" : "password"}
              isRequired
              errorMessage={error?.message}
              isInvalid={invalid}
              validationBehavior="aria"
              classNames={{
                inputWrapper: ["bg-content2", "border", "border-default"],
                base: ["w-full"],
              }}
              labelPlacement="inside"
              placeholder="Inserisci la nuova password"
              endContent={
                <button
                  type="button"
                  className="cursor-pointer"
                  onClick={() =>
                    setIsNewPasswordVisible((prevState) => !prevState)
                  }
                >
                  {isNewPasswordVisible ? (
                    <Eye size={20} />
                  ) : (
                    <EyeClosed size={20} />
                  )}
                </button>
              }
            />
          </>
        )}
        rules={{
          required: "La nuova password è obbligatoria",
          minLength: {
            value: 6,
            message: "La nuova password deve contenere almeno 6 caratteri",
          },
        }}
      />
      <Button
        type="submit"
        color="primary"
        className="w-full md:w-min self-end"
        disabled={isLoading}
        isLoading={isLoading}
      >
        Modifica password
      </Button>
    </form>
  );
}
