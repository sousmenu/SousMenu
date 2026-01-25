import LoginForm from "@/components/pages/login/LoginForm";

export default function page() {
  return (
    <div className="flex gap-16 md:px-16 lg:px-32 xl:px-48 h-screen items-center">
      <LoginForm />
      <div className="hidden md:flex flex-1" />
    </div>
  );
}
