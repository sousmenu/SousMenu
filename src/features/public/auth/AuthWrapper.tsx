import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ReactNode } from "react";

interface AuthWrapperProps {
  children: ReactNode;
  title: string;
  subtitle: string;
  backLink?: string;
  backLinkText?: string;
}

export default function AuthWrapper({
  children,
  title,
  subtitle,
  backLink = "/",
  backLinkText = "Torna alla home",
}: AuthWrapperProps) {
  return (
    <div className="flex-1 flex flex-col justify-center gap-4 px-4 md:px-16">
      <div className="flex flex-col gap-2">
        <Link
          href={backLink}
          className="text-sm flex items-center gap-2 hover:opacity-70 transition-opacity"
        >
          <ArrowLeft className="size-4" /> {backLinkText}
        </Link>
        <div className="flex flex-col">
          <h1 className="font-bold text-2xl md:text-3xl">{title}</h1>
          <p className="text-sm text-default-600">{subtitle}</p>
        </div>
      </div>
      {children}
    </div>
  );
}
