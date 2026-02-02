import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <div className="sticky top-0 z-50 rounded-b-xl backdrop-blur-sm bg-background/80 flex justify-between items-center p-4 transition-all md:w-7/8 md:mx-auto">
      <div className="relative w-30 h-10 md:w-35 md:h-12">
        <Image
          src="/logo-with-text.png"
          alt="Logo with text"
          fill
          priority
          className="object-contain"
        />
      </div>
      <Link
        href="/login"
        className="text-sm bg-primary/20 p-2 px-4 text-primary-600 rounded-xl w-min text-nowrap hover:bg-primary/10 transition-colors"
      >
        Accedi
      </Link>
    </div>
  );
}
