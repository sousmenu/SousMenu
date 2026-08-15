import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import AuthWrapper from "@/features/public/auth/AuthWrapper";
import RegisterForm from "@/features/public/auth/RegisterForm";
import Image from "next/image";

export default async function Register() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }
  if (session.user.role !== "admin") {
    redirect("/dashboard/restaurants");
  }

  return (
    <div className="grid grid-cols-1 h-screen bg-background md:grid-cols-2">
      <div className="hidden bg-content2 md:flex items-center justify-center border-r border-default">
        <div className="relative w-full h-full mx-16">
          <Image
            src="/landing/auth_image.svg"
            alt="Hero image"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>
      <div className="flex items-center justify-center">
        <AuthWrapper
          title="Registrati"
          subtitle="Registrati per iniziare a gestire i tuoi menu"
        >
          <RegisterForm />
        </AuthWrapper>
      </div>
    </div>
  );
}
