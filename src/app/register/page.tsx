import RegisterForm from "@/components/pages/register/RegisterForm";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import Image from "next/image";
import { redirect } from "next/navigation";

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
      <div className="flex-1 flex flex-col justify-center px-4 md:px-16 border-l border-default">
        <RegisterForm />
      </div>
    </div>
  );
}
