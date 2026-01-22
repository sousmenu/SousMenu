import { Chip } from "@heroui/chip";

function getStatusColor(status: string) {
  switch (status) {
    case "available":
      return "success";
    case "unavailable":
      return "danger";
  }
}

interface IngredientStatusChipProps {
  status: string;
}

export default function IngredientStatusChip({
  status,
}: IngredientStatusChipProps) {
  const color = getStatusColor(status);

  return (
    <Chip color={color} variant="flat">
      {status === "available"
        ? "Disponibile"
        : status === "unavailable"
          ? "Non Disponibile"
          : "Disponibilità Limitata"}
    </Chip>
  );
}
