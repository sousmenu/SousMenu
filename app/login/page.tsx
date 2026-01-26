import LoginForm from "@/components/pages/login/LoginForm";
import BlurredBlobs from "@/components/UI/BlurredBlobs";

export default function page() {
  return (
    <div className="flex justify-center items-center h-screen gap-16 px-4 md:px-16 lg:px-32 xl:px-48">
      <BlurredBlobs />
      <LoginForm />
      <div className="hidden md:flex flex-1" />
    </div>
  );
}
