
"use client";

import { useState } from "react";
import Image from "next/image";

interface BrandLogoProps {
  brand: string;
}

export default function BrandLogo({
  brand,
}: BrandLogoProps) {

  const [hasError, setHasError] = useState(false);

  const slug = brand
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return (

    <div
      className="
        relative flex h-14 w-24
        items-center justify-center
      "
    >

      {!hasError ? (

        <Image
          src={`/assets/brands/${slug}.png`}
          alt={`${brand} logo`}
          width={96}
          height={56}
          onError={() => setHasError(true)}
          className="
            h-full w-full object-contain
            drop-shadow-[0_2px_8px_rgba(255,255,255,0.1)]
            transition-transform duration-300
            group-hover:scale-110
          "
        />

      ) : (

        <span
          className="
            text-xl font-black
            tracking-widest text-zinc-400
          "
        >

          {brand.slice(0, 3).toUpperCase()}

        </span>

      )}

    </div>

  );

}
