import Image from "next/image";
import type { DevotionalArtwork } from "@/lib/prayer-cards/types";

export function PrayerCardArtwork({
  artwork,
  sizes,
  decorative = false,
}: {
  artwork: DevotionalArtwork;
  sizes: string;
  decorative?: boolean;
}) {
  return (
    <Image
      src={artwork.imagePath}
      alt={decorative ? "" : artwork.alt}
      width={artwork.width}
      height={artwork.height}
      sizes={sizes}
      className="h-auto max-w-full"
    />
  );
}
