import { MenuForm } from "@/components/pages/menus/create/MenuForm";

export default function MenusCreate() {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-foreground font-bold text-lg md:text-xl">Nuovo Menu</p>
      <MenuForm />
    </div>
  );
}
