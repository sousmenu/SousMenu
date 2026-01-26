interface StatusCircleProps {
  status: boolean;
}

export default function StatusCircle({ status }: StatusCircleProps) {
  return (
    <div
      className={`w-2 h-2 min-w-2 max-w-2 min-h-2 max-h-2 opacity-70 rounded-full md:hidden ${status ? "bg-success" : "bg-danger"}`}
    />
  );
}
