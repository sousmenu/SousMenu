import Image from "next/image";
import Link from "next/link";
import { Home } from "lucide-react";
import SidebarContent from "./SidebarContent";

interface SidebarProps {
  username: string;
  email: string;
}

export default function Sidebar({ username, email }: SidebarProps) {
  return (
    <aside className="hidden lg:flex lg:flex-col min-w-80 max-w-80 bg-background border-r border-default">
      <div className="p-4 pb-2">
        <Image
          src="/logo_with_text.svg"
          alt="Logo with text"
          width={130}
          height={30}
          priority
          className="object-contain"
        />
      </div>
      <SidebarContent username={username} email={email} />
    </aside>
  );
}
