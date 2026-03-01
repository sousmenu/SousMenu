import LoginForm from "@/features/auth/components/LoginForm";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import Image from "next/image";
import { redirect } from "next/navigation";

export default async function Login() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    redirect("/dashboard/restaurants");
  }

  return (
    <div className="grid grid-cols-1 h-screen bg-background md:grid-cols-2">
      <div className="hidden bg-content2 md:flex items-center justify-center">
        <div className="relative w-full h-full mx-16">
          <Image
            src="/landing/hero_image.svg"
            alt="Hero image"
            fill
            className="object-contain"
          />
        </div>
      </div>
      <LoginForm />
    </div>
  );
}
