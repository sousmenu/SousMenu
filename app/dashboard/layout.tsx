import Sidebar from "@/components/navigation/Sidebar";
import Navbar from "@/components/navigation/Navbar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col h-full lg:flex-row max-h-screen min-h-screen">
      <Sidebar />
      <Navbar />
      <div className="flex-1 p-4 overflow-y-auto">{children}</div>
    </div>
  );
}
