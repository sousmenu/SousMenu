import Modal from "@/components/modals/Modal";
import { Restaurant } from "@/types/models";
import { addToast } from "@heroui/react";
import {
  ChevronRight,
  Copy,
  MapPin,
  Phone,
  Wifi,
  ExternalLink,
} from "lucide-react";
import { ReactNode } from "react";

interface InfoModalProps {
  restaurant: Restaurant;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export default function InfoModal({
  restaurant,
  isOpen,
  onOpenChange,
}: InfoModalProps) {
  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
      <div>
        <h2 className="font-semibold text-xl">{restaurant.name}</h2>
        <p className="text-sm text-default-600">
          Informazioni e contatti del locale
        </p>
      </div>
      <div className="flex flex-col gap-1 -mx-2">
        {restaurant.address && <InfoAddress address={restaurant.address} />}
        {restaurant.phoneNumber?.number && (
          <InfoPhoneNumber phoneNumber={restaurant.phoneNumber} />
        )}
        {restaurant.wifi?.name && <InfoWifi wifi={restaurant.wifi} />}
      </div>
    </Modal>
  );
}

interface InfoRowProps {
  icon: ReactNode;
  title: string;
  subtitle?: string;
  onClick: () => void;
  rightElement?: ReactNode;
}

function InfoRow({
  icon,
  title,
  subtitle,
  onClick,
  rightElement = <ChevronRight size={18} />,
}: InfoRowProps) {
  return (
    <button
      onClick={onClick}
      className="w-full cursor-pointer flex items-center justify-between p-2 rounded-2xl transition-colors hover:bg-default-100 active:scale-[0.98] text-left"
    >
      <div className="flex items-center gap-3">
        <div className="text-primary">{icon}</div>
        <div>
          <p className="text-sm font-medium">{title}</p>
          {subtitle && <p className="text-xs text-default-600">{subtitle}</p>}
        </div>
      </div>
      <div className="text-default-600">{rightElement}</div>
    </button>
  );
}

function InfoAddress({ address }: { address: string }) {
  const handleOpenMaps = () => {
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    window.open(mapsUrl, "_blank");
  };

  return (
    <InfoRow
      icon={<MapPin size={20} />}
      title={address}
      subtitle="Apri in Google Maps"
      onClick={handleOpenMaps}
      rightElement={<ExternalLink size={16} />}
    />
  );
}

function InfoPhoneNumber({
  phoneNumber,
}: {
  phoneNumber: { countryCode: string; number: string };
}) {
  const fullPhone = `${phoneNumber.countryCode}${phoneNumber.number}`;

  return (
    <InfoRow
      icon={<Phone size={20} />}
      title={`${phoneNumber.countryCode} ${phoneNumber.number}`}
      subtitle="Tocca per chiamare"
      onClick={() => window.open(`tel:${fullPhone}`)}
    />
  );
}

function InfoWifi({ wifi }: { wifi: { name: string; password: string } }) {
  const handleCopy = () => {
    navigator.clipboard
      .writeText(wifi.password)
      .then(() => {
        addToast({ title: "Password copiata!", color: "success" });
      })
      .catch(() => {
        addToast({ title: "Errore durante la copia", color: "danger" });
      });
  };

  return (
    <InfoRow
      icon={<Wifi size={20} />}
      title={wifi.name}
      subtitle={`Password: ${wifi.password}`}
      onClick={handleCopy}
      rightElement={<Copy size={16} />}
    />
  );
}
