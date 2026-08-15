import { Input } from "@heroui/input";
import { Search } from "lucide-react";

interface SearchbarProps {
  handleSearch: (query: string) => void;
  placeholder?: string;
}

export default function Searchbar({
  handleSearch,
  placeholder,
}: SearchbarProps) {
  return (
    <Input
      classNames={{
        inputWrapper: "border border-default bg-background",
        base: "w-full lg:w-80",
      }}
      placeholder={placeholder || "Cerca"}
      startContent={<Search />}
      onChange={(e) => handleSearch(e.target.value)}
      radius="lg"
    />
  );
}
