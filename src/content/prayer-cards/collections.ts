import { stTherese } from "@/content/prayer-cards/st-therese";
import type { PrayerCardCollection } from "@/lib/prayer-cards/types";

export const prayerCardCollections: readonly PrayerCardCollection[] = [stTherese];

export function getPrayerCardCollection(slug: string) {
  return prayerCardCollections.find((collection) => collection.slug === slug);
}
