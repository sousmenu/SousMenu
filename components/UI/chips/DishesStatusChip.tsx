import { Chip } from "@heroui/chip";

function getStatusColor(status: string) {
  switch (status) {
    case "available":
      return "success";
    case "unavailable":
      return "danger";
  }
}

interface DishesStatusChipProps {
  status: string;
}

export default function DishesStatusChip({ status }: DishesStatusChipProps) {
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
