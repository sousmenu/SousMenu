import Image from "next/image";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="grid grid-cols-1 h-screen bg-background md:grid-cols-2">
      <div className="hidden bg-content2 md:flex items-center justify-center border-r border-default">
        <div className="relative w-full h-full mx-16">
          <Image
            src="/landing/hero_image.svg"
            alt="Hero image"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>
      <div className="flex items-center justify-center">{children}</div>
    </div>
  );
}
