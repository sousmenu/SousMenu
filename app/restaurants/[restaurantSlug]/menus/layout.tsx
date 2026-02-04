export default function RegisterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-svh flex mx-auto md:w-[65%] lg:w-[45%]">
      {children}
    </div>
  );
}
