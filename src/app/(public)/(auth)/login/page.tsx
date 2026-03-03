import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import AuthWrapper from "@/features/public/auth/AuthWrapper";
import LoginForm from "@/features/public/auth/LoginForm";
import Link from "next/link";

export default async function Login() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    redirect("/dashboard/restaurants");
  }

  return (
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
  );
}
