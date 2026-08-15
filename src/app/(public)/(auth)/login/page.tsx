import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import AuthWrapper from "@/features/public/auth/AuthWrapper";
import LoginForm from "@/features/public/auth/LoginForm";
import Link from "next/link";
import Image from "next/image";

export default async function Login() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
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
        <AuthWrapper title="Accedi" subtitle="Accedi per gestire i tuoi menu">
          <LoginForm />
          <p className="text-xs md:text-sm text-center">
            Non hai un account?{" "}
            <Link
              href="mailto:sousmenu@gmail.com"
              className="underline text-primary hover:opacity-80"
            >
              Contattaci
            </Link>
          </p>
        </AuthWrapper>
      </div>
    </div>
  );
}
