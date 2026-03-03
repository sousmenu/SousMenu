import AccountView from "@/features/dashboard/account/AccountView";
import Header from "@/features/dashboard/account/Header";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function Account() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen">
      <Header />
      <AccountView user={session.user} />
    </div>
  );
}
