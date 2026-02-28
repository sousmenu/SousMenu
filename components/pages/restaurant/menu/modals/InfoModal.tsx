import { Restaurant } from "@/types/models";
import { Modal, ModalBody, ModalContent } from "@heroui/modal";
import { addToast } from "@heroui/react";
import { ChevronRight, Copy, MapPin, Phone, Wifi } from "lucide-react";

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
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      classNames={{ body: ["p-4"] }}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalBody>
              <div>
                <p className="font-semibold text-xl">{restaurant.name}</p>
                <p className="text-sm text-foreground/80">
                  Visualizza altre informazioni su questo locale
                </p>
              </div>
              <div className="flex flex-col">
                {restaurant.address && (
                  <InfoAddress address={restaurant.address} />
                )}
                {restaurant.phoneNumber?.number && (
                  <InfoPhoneNumber phoneNumber={restaurant.phoneNumber} />
                )}
                {restaurant.wifi?.name && <InfoWifi wifi={restaurant.wifi} />}
              </div>
            </ModalBody>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}

interface InfoAddressProps {
  address: string;
}

function InfoAddress({ address }: InfoAddressProps) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <div
      className="flex gap-2 items-center py-4 border-y border-default cursor-pointer justify-between"
      onClick={() => window.open(mapsUrl, "_blank")}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter") window.open(mapsUrl, "_blank");
      }}
    >
      <div className="flex gap-2 items-center">
        <MapPin size={18} />
        <p className="text-sm">{address}</p>
      </div>
      <ChevronRight color="#11181C90" size={18} />
    </div>
  );
}

interface InfoPhoneNumberProps {
  phoneNumber: {
    countryCode: string;
    number: string;
  };
}

function InfoPhoneNumber({ phoneNumber }: InfoPhoneNumberProps) {
  const fullPhone = `${phoneNumber.countryCode}${phoneNumber.number}`;

  return (
    <div
      onClick={() => {
        window.location.href = `tel:${fullPhone}`;
      }}
      className="flex gap-4 justify-between items-center py-4 border-b border-default cursor-pointer"
    >
      <div className="flex gap-2 items-center">
        <Phone size={18} />
        <p className="text-sm">
          {phoneNumber.countryCode} {phoneNumber.number}
        </p>
      </div>
      <ChevronRight color="#11181C90" size={18} />
    </div>
  );
}

interface InfoWifiProps {
  wifi: {
    name: string;
    password: string;
  };
}

function InfoWifi({ wifi }: InfoWifiProps) {
  const handleCopy = () => {
    if (!navigator.clipboard) {
      alert("Il tuo browser non supporta la copia negli appunti");
      return;
    }

    navigator.clipboard
      .writeText(wifi.password)
      .then(() => {
        addToast({
          title: "Password copiata negli appunti",
          color: "success",
          radius: "lg",
        });
      })
      .catch(() => {
        addToast({
          title: "Errore durante la copia",
          color: "danger",
          radius: "lg",
        });
      });
  };

  return (
    <div
      className="flex gap-4 justify-between items-center py-4 border-b border-default cursor-pointer"
      onClick={handleCopy}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter") handleCopy();
      }}
    >
      <div className="flex gap-2 items-center">
        <Wifi size={18} />
        <p className="text-sm">{wifi.name}</p>
      </div>
      <Copy color="#11181C90" size={18} />
    </div>
  );
}
