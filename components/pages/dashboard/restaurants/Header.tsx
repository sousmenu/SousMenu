import { Avatar } from "@heroui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "@heroui/popover";
import { Button } from "@heroui/button";
import Image from "next/image";
import { LogOut } from "lucide-react";
import { signOut } from "@/actions/auth/auth";
import { User } from "better-auth";

interface HeaderProps {
  user: User;
}

export default function Header({ user }: HeaderProps) {
  return (
    <div className="flex p-4 justify-between border-b border-default bg-background">
      <div className="flex justify-start items-center">
        <Image
          src="/logo_with_text.png"
          alt="Logo with text"
          width={130}
          height={30}
          priority
          className="object-contain"
        />
      </div>
      <Popover placement="bottom">
        <PopoverTrigger>
          <Avatar
            name={user.name}
            isBordered
            size="sm"
            className="bg-primary text-background cursor-pointer"
          />
        </PopoverTrigger>
        <PopoverContent className="p-2 py-3 bg-background border border-default rounded-xl">
          <div className="border-b border-default pb-2 px-2">
            <div className="text-foreground/80 font-semibold">
              Collegato come
            </div>
            <div className="text-foreground text-sm">{user.email}</div>
          </div>
          <Button
            className="mt-2 w-full justify-start"
            size="sm"
            variant="light"
            color="danger"
            startContent={<LogOut size={14} />}
            onPress={signOut}
          >
            Esci
          </Button>
        </PopoverContent>
      </Popover>
    </div>
  );
}
