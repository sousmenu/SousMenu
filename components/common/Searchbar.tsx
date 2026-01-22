import { Input } from "@heroui/input";
import { Search } from "lucide-react";

export default function Searchbar() {
  return (
    <Input
      classNames={{
        mainWrapper: ["border", "border-default", "rounded-xl"],
        inputWrapper: ["bg-background"],
        base: ["w-80"],
      }}
      placeholder="Cerca ingredienti"
      startContent={<Search />}
    />
  );
}
