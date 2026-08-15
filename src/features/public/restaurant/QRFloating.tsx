"use client";

import { QRCodeCanvas } from "qrcode.react";

interface QRFloatingProps {
  restaurantSlug: string;
}

export default function QRFloating({ restaurantSlug }: QRFloatingProps) {
  return (
    <div className="hidden lg:flex fixed bottom-4 right-4 z-50 p-2 bg-background rounded-2xl shadow-md border border-default">
      <QRCodeCanvas  value={`sousmenu.it/${restaurantSlug}`} size={100} />
    </div>
  );
}
