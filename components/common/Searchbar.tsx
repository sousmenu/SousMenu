import { Input } from "@heroui/input";
import { Search } from "lucide-react";

interface SearchbarProps {
  handleSearch: (query: string) => void;
}

export default function Searchbar({ handleSearch }: SearchbarProps) {
  return (
    <Input
      classNames={{
        mainWrapper: ["border", "border-default", "rounded-xl"],
        inputWrapper: ["bg-background"],
        base: ["w-80"],
      }}
      placeholder="Cerca ingredienti"
      startContent={<Search />}
      onChange={(e) => handleSearch(e.target.value)}
    />
  );
}
