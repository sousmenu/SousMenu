"use client";

import { Switch } from "@heroui/switch";
import { Check, X } from "lucide-react";
import { useState, useTransition } from "react";

interface StatusSwitchProps {
  id: string;
  status: boolean;
  onChange: (id: string, status: boolean) => Promise<{ success: boolean }>;
}

export default function StatusSwitch({
  id,
  status,
  onChange,
}: StatusSwitchProps) {
  const [isSelected, setIsSelected] = useState(status);
  const [isPending, startTransition] = useTransition();

  const handleChange = (value: boolean) => {
    setIsSelected(value);

    startTransition(async () => {
      const result = await onChange(id, value);

      if (!result.success) {
        setIsSelected(!value);
      }
    });
  };

  return (
    <Switch
      isSelected={isSelected}
      isDisabled={isPending}
      onValueChange={handleChange}
      color="success"
      startContent={<Check color="#EEEEEE" />}
      endContent={<X color="#EEEEEE" />}
      classNames={{ wrapper: "bg-danger" }}
    />
  );
}
