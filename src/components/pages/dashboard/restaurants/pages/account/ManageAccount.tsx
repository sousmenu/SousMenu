import { signOut } from "@/features/auth/actions";
import { ChevronRight } from "lucide-react";

export default function ManageAccount() {
  return (
    <div className="flex flex-col gap-2">
      <p>Gestisci account</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
        <div
          onClick={signOut}
          className="select-none flex justify-between items-center cursor-pointer bg-background border border-default rounded-xl p-2 hover:bg-background/80 transition-colors"
        >
          <div>
            <p>Esci</p>
            <p className="text-sm text-foreground/80">
              Esci temporaneamente dall'account
            </p>
          </div>
          <ChevronRight size={16} color="#00000080" />
        </div>
      </div>
    </div>
  );
}
