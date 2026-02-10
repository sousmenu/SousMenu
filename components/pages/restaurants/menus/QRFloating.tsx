"use client";

import { QRCodeCanvas } from "qrcode.react";

interface QRFloatingProps {
  restaurantSlug: string;
}

export default function QRFloating({ restaurantSlug }: QRFloatingProps) {
  return (
    <div className="hidden lg:flex fixed bottom-4 right-4 z-50 p-2 bg-background rounded-xl shadow-md border border-default">
      <QRCodeCanvas
        value={`sousmenu.it/${restaurantSlug}`}
        size={100}
        imageSettings={{
          src: "/logo.png",
          x: undefined,
          y: undefined,
          height: 24,
          width: 24,
          opacity: 1,
          excavate: true,
        }}
      />
    </div>
  );
}
