import { Chip } from "@heroui/chip";

function getStatusColor(status: boolean) {
  if (status) return "success";
  return "danger";
}

interface StatusChipProps {
  status: boolean;
}

export default function StatusChip({ status }: StatusChipProps) {
  const color = getStatusColor(status);

  return (
    <Chip color={color} variant="flat">
      {status ? "Disponibile" : "Non disponibile"}
    </Chip>
  );
}
