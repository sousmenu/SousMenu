import Image from "next/image";

export default function Sidebar() {
  return (
    <div className="min-w-80 max-w-80 bg-background border-r border-default">
      <div className="mx-4 py-4 border-b border-default flex items-center gap-2">
        <Image src="/logo.png" alt="Logo" width={50} height={50}  className="rounded-xl border border-default"/>
        <div>
          <p className="font-semibold text-lg text-foreground">Tablely</p>
          <p className=" text-sm text-foreground/70">Admin</p>
        </div>
      </div>
    </div>
  );
}
