import { Avatar } from "@heroui/avatar";
import { User } from "better-auth";
import PersonalDetails from "./PersonalDetails";
import ManageAccount from "./ManageAccount";

interface AccountViewProps {
  user: User;
}

export default function AccountView({ user }: AccountViewProps) {
  return (
    <div className="p-4 flex flex-col gap-4">
      <div className="flex gap-4 items-center">
        <Avatar
          name={user.name}
          size="lg"
          className="bg-primary text-white"
          isBordered
        />
        <div>
          <p className="font-bold text-lg">{user.name}</p>
          <p className="text-sm text-foreground/80">{user.email}</p>
        </div>
      </div>
      <PersonalDetails user={user} />
      <ManageAccount />
    </div>
  );
}
