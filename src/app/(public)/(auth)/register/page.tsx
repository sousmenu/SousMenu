import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import AuthWrapper from "@/features/public/auth/AuthWrapper";
import RegisterForm from "@/features/public/auth/RegisterForm";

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
    <AuthWrapper
      title="Registrati"
      subtitle="Registrati per iniziare a gestire i tuoi menu"
    >
      <RegisterForm />
    </AuthWrapper>
  );
}
