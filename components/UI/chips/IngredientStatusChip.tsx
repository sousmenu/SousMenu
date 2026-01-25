import { Chip } from "@heroui/chip";

function getStatusColor(status: boolean) {
  if (status) return "success";

  return "danger";
}

interface IngredientStatusChipProps {
  status: boolean;
}

export default function IngredientStatusChip({
  status,
}: IngredientStatusChipProps) {
  const color = getStatusColor(status);

  return (
    <Chip color={color} variant="flat">
      {status ? "Disponibile" : "Non disponibile"}
    </Chip>
  );
}
