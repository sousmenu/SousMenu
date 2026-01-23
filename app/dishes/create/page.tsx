import { DishForm } from "@/components/pages/dishes/create/DishForm";

export default function DishesCreate() {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">
        Nuovo Piatto
      </p>
      <DishForm />
    </div>
  );
}
