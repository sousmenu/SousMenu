import { Spinner } from "@heroui/spinner";

export default function Loading() {
  return (
    <div className="p-4 bg-background flex justify-center">
      <Spinner color="primary" size="sm" />
    </div>
  );
}
