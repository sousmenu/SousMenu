import LoginForm from "@/components/pages/login/LoginForm";
import BlurredBlobs from "@/components/UI/BlurredBlobs";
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
    <div className="grid grid-cols-1 md:grid-cols-2 justify-center items-center h-screen gap-16">
      <BlurredBlobs />
      <LoginForm />
      <div className="hidden md:flex relative h-full md:mx-8 lg:mx-16 z-30">
        <Image
          src="/hero_image.png"
          alt="Hero image"
          fill
          className="object-contain mx-auto"
        />
      </div>
    </div>
  );
}
