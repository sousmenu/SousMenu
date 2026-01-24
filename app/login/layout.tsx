export default function LoginLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="bg-background bg-cover bg-center min-h-screen max-h-screen">
      {children}
    </div>
  );
}
