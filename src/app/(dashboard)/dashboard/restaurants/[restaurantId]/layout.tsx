import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar/Sidebar";
import MobileHeader from "@/components/layout/Sidebar/MobileHeader";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex flex-col h-full lg:flex-row max-h-screen min-h-screen">
      <Sidebar username={session.user.name} email={session.user.email} />
      <MobileHeader username={session.user.name} email={session.user.email} />
      <div className="flex-1 p-4 overflow-y-auto">{children}</div>
    </div>
  );
}
