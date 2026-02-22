"use client";

import { useState, useRef, useEffect } from "react";

interface Props {
  restaurantId: string;
}

export default function RestaurantCover({ restaurantId }: Props) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  const imgRef = useRef<HTMLImageElement>(null);

  const src = `${process.env.NEXT_PUBLIC_CDN_URL}/restaurants/${restaurantId}/cover.jpg`;

  useEffect(() => {
    if (imgRef.current?.complete) {
      if (imgRef.current.naturalWidth === 0) {
        setError(true);
      } else {
        setLoaded(true);
      }
    }
  }, []);

  return (
    <div className="absolute top-0 left-0 w-full aspect-video overflow-hidden h-32 lg:rounded-t-2xl bg-content2 border-b border-default">
      <img
        ref={imgRef}
        src={src}
        alt=""
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          loaded && !error ? "opacity-100" : "opacity-0"
        }`}
        style={{ display: error ? "none" : undefined }}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
      />
    </div>
  );
}
